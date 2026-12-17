-- Operational records are available only through the authenticated Edge backend.
-- Browser roles cannot read whole snapshots, membership, audit, or private photos.
create table public.workspaces (
 id text primary key check (id in ('demo','live')),
 revision integer not null default 0 check (revision>=0),
 data jsonb not null check (jsonb_typeof(data)='object'),
 updated_at timestamptz not null default now()
);
create table public.members (
 email text primary key check (email=lower(email)),
 role text not null check (role in ('owner','supervisor','cleaner','client')),
 worker_id text,
 created_at timestamptz not null default now()
);
create table public.audit (
 id uuid primary key default gen_random_uuid(),
 workspace text not null references public.workspaces(id),
 actor text not null,
 action text not null,
 entity text,
 created_at timestamptz not null default now()
);
create index audit_workspace_created on public.audit(workspace,created_at desc);
create table public.deliveries (
 message_id text primary key,
 state text not null,
 provider_id text,
 error text,
 created_at timestamptz not null default now(),
 updated_at timestamptz not null default now()
);
alter table public.workspaces enable row level security;
alter table public.members enable row level security;
alter table public.audit enable row level security;
alter table public.deliveries enable row level security;
revoke all on public.workspaces,public.members,public.audit,public.deliveries from anon,authenticated;
grant select,insert,update,delete on public.workspaces,public.members,public.audit,public.deliveries to service_role;
-- Invoker rights, callable only by trusted backend; revision, audit and membership commit together.
create function public.save_workspace(p_space text,p_data jsonb,p_revision integer,p_actor text,p_action text,p_entity text,p_member_change jsonb default null)
returns boolean language plpgsql security invoker set search_path='' as $$
begin
 update public.workspaces set data=p_data,revision=revision+1,updated_at=now() where id=p_space and revision=p_revision;
 if not found then return false; end if;
 if p_member_change is not null then
   if not exists(select 1 from public.members where email=p_actor and role='owner') then raise exception 'Owner required'; end if;
   if (p_member_change->>'email')=p_actor then raise exception 'Cannot change own membership'; end if;
   if coalesce((p_member_change->>'remove')::boolean,false) then
     delete from public.members where email=p_member_change->>'email' and role!='owner';
   else
     if p_member_change->>'role' not in ('supervisor','cleaner','client') then raise exception 'Invalid role'; end if;
     insert into public.members(email,role,worker_id) values (lower(p_member_change->>'email'),p_member_change->>'role',p_member_change->>'worker_id')
     on conflict(email) do update set role=excluded.role,worker_id=excluded.worker_id where members.role!='owner';
   end if;
 end if;
 insert into public.audit(workspace,actor,action,entity) values(p_space,p_actor,p_action,p_entity);
 return true;
end; $$;
revoke all on function public.save_workspace(text,jsonb,integer,text,text,text,jsonb) from public,anon,authenticated;
grant execute on function public.save_workspace(text,jsonb,integer,text,text,text,jsonb) to service_role;
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('service-photos','service-photos',false,6000000,array['image/jpeg','image/png','image/webp']) on conflict(id) do nothing;
