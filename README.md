# Kros Operations

Aplicación: https://kron-gules.vercel.app/ · Acceso: https://kron-gules.vercel.app/login

MVP para gestionar limpieza residencial, Airbnb, clientes, equipo, agenda, checklists, incidencias con fotos, cotizaciones, cobros, pagos y solicitudes del cliente. El repositorio y proyecto de despliegue se llaman `kron`; la marca de la aplicación es **Kros Operations**.

## Arquitectura

- **Vercel / Next.js 16**: interfaz responsive y rutas de sesión/proxy.
- **Supabase Auth**: acceso mediante enlace de correo y cookies de sesión.
- **Supabase Edge Function `kros-operations`**: verifica cada JWT con `getUser`, requiere correo confirmado y membresía autorizada, aplica reglas y filtros por rol.
- **Postgres**: snapshots JSONB separados para demo y operación real, control de concurrencia por revisión, auditoría y cambios de membresía en una transacción.
- **Storage privado `service-photos`**: evidencias e incidencias. Subidas directas al backend para conservar el límite de 6 MB sin atravesar el límite de Vercel.

Es un MVP de una sola empresa. Las tablas tienen RLS y no conceden acceso directo a `anon` ni `authenticated`; todo acceso operativo pasa por las reglas del backend. Las claves privadas permanecen en el entorno de Edge Functions. La demo pública usa fixtures y es de solo lectura. No se asigna administración automáticamente al primer visitante.

## Desarrollo

```sh
npm ci
cp .env.example .env.local
# Completar URL y clave publishable del proyecto
npm run dev
npm run typecheck
npm test
npm run build
```

## Despliegue

1. Aplicar `supabase/migrations/` en el proyecto Supabase seleccionado.
2. Registrar por un canal administrativo la cuenta propietaria verificada en `members`; no incluir correos reales, passwords ni tokens en este repositorio público.
3. Desplegar `supabase/functions/kros-operations` con su `deno.json`. `verify_jwt=false` es intencional: la función verifica los tokens con Auth para admitir claves modernas y una demo pública sin exponer datos guardados.
4. En Vercel definir `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` y conectar la rama `main`.
5. En Supabase Auth establecer la URL pública de la aplicación y autorizar exactamente `/auth/callback` en las URLs de redirección. Configurar SMTP propio para uso operativo; el servicio de correo predeterminado tiene restricciones de destinatarios y límites.
6. Ingresar por `/login` con la cuenta propietaria y registrar el resto de miembros desde Configuración. La membresía autoriza el acceso; cada persona inicia sesión y confirma su propio correo.

Cambios de interfaz se despliegan desde GitHub a Vercel. Cambios de backend requieren desplegar también la Edge Function; los SQL requieren aplicar la migración correspondiente. Después de modificar `lib/domain.ts` o `lib/catalog.ts`, ejecutar `npm run sync:edge` y desplegar ambas partes. `npm test` verifica que esas copias coincidan.

## Conexiones externas

Google Calendar y Twilio son adaptadores opcionales, desactivados si faltan credenciales. Sus secretos se configuran únicamente en Supabase Edge Functions. Calendar es manual; SMS requiere consentimiento y confirmación explícita de envío en la app, con registro para evitar duplicados. No hay conexiones activas a Quo, Breezeway, QuickBooks o Zillow.

## Migración desde Sites

El origen permanece disponible sin modificaciones. Se encontró un único workspace de demo en revisión 0 y ninguna operación real guardada. La demo del destino se regenera con fixtures actuales. Se conserva la membresía propietaria mediante inserción administrativa, fuera del código público. Los identificadores históricos de Calendar se mantienen para no duplicar eventos si se conectara una cuenta existente.
