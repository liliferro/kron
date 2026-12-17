alter table public.members add column active boolean not null default true;
alter table public.members add column updated_at timestamptz not null default now();
-- Administrative account changes serialize so two admins cannot deactivate each other concurrently.
create function public.manage_member(p_actor text,p_email text,p_role text,p_worker text,p_active boolean)
returns void language plpgsql security invoker set search_path='' as $$
begin
 lock table public.members in share row exclusive mode;
 if not exists(select 1 from public.members where email=p_actor and role='owner' and active) then raise exception 'Active admin required'; end if;
 if lower(p_email)=p_actor then raise exception 'Cannot change self'; end if;
 if p_role not in ('owner','cleaner') then raise exception 'Invalid role'; end if;
 if p_role='cleaner' and p_active and not exists(
   select 1 from public.workspaces w cross join lateral jsonb_array_elements(w.data->'workers') worker
   where w.id='live' and worker->>'id'=p_worker and (worker->>'active')::boolean
 ) then raise exception 'Active worker required'; end if;
 insert into public.members(email,role,worker_id,active) values(lower(p_email),p_role,case when p_role='cleaner' then p_worker else null end,p_active)
 on conflict(email) do update set role=excluded.role,worker_id=excluded.worker_id,active=excluded.active,updated_at=now();
 insert into public.audit(workspace,actor,action,entity) values('live',p_actor,case when p_active then 'member_saved' else 'member_deactivated' end,lower(p_email));
end; $$;
revoke all on function public.manage_member(text,text,text,text,boolean) from public,anon,authenticated;
grant execute on function public.manage_member(text,text,text,text,boolean) to service_role;
-- Retire the original membership mutation path; all access changes use manage_member.
create or replace function public.save_workspace(p_space text,p_data jsonb,p_revision integer,p_actor text,p_action text,p_entity text,p_member_change jsonb default null)
returns boolean language plpgsql security invoker set search_path='' as $$
begin
 if p_member_change is not null then raise exception 'Use account management'; end if;
 update public.workspaces set data=p_data,revision=revision+1,updated_at=now() where id=p_space and revision=p_revision;
 if not found then return false; end if;
 insert into public.audit(workspace,actor,action,entity) values(p_space,p_actor,p_action,p_entity);
 return true;
end; $$;
