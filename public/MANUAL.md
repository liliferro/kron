# Kros Operations · Guía de uso del MVP

## 1. Probar sin afectar la operación

El selector superior permite usar **Modo demostración** (datos de ejemplo) y **Operación real** (comienza vacío). Los cambios se guardan en la base de datos del entorno elegido. No se envían mensajes desde la demostración.

## 2. Preparar el negocio

En Configuración → Negocio completa nombre, zona horaria, horario de atención, datos de Zelle/Venmo y enlace de reseñas. El horario se usa en las solicitudes de citas; no activa respuestas automáticas de Quo.

En Configuración → Tabulador ajusta las seis tarifas base por 2,000 ft², extras y descuentos. Las tarifas cargadas son de ejemplo. Marca la validación solo después de revisarlas con Kros Operations. No se agregan comisiones ni impuestos automáticamente.

## 3. Clientes y equipo

Crea un cliente con nombre, dirección, zona, preferencias e idioma. Usa teléfonos con código de país (+1…). Marca consentimiento SMS solo si realmente existe.

Agrega cleaners, esquema de pago, tarifa, zona, vehículo y días de trabajo. El calendario bloqueará cruces y días de descanso.

## 4. Cotizar y agendar

En Cotizaciones → Nueva cotización captura las dimensiones verificadas; no hay consulta automática de Zillow. Revisa el estimado, guarda y aprueba. Puedes imprimir o guardar como PDF con el diálogo del navegador. Después conviértela en servicio seleccionando fecha y equipo.

También puedes crear un servicio directamente en Agenda. Las recurrencias generan hasta 12 visitas en el momento de guardar; no se prolongan indefinidamente. Cada visita tiene su propio ID. Editar una visita no altera las demás. La repetición mensual usa el día válido más cercano en meses cortos.

## 5. Jornada del equipo

Abre la tarea y consulta mapa, preferencias e instrucciones. Pulsa Iniciar servicio al comenzar. Marca el checklist, sube fotos y registra incidencias. Airbnb exige por lo menos una foto para cerrar. Pulsa Completar servicio al terminar; el sistema guarda tiempo real, calcula el pago al equipo y prepara los mensajes de cobro/reseña.

El equipo asignado comparte el mismo inicio y fin del servicio. Las tarifas por hora calculan ese tiempo real, no las horas estimadas. La supervisora puede dejar su inspección.

## 6. Cobros y pagos

Cobros a clientes: registra el dinero que ya recibiste y su referencia. Acepta abonos parciales y bloquea importes superiores al saldo.

Pagos al equipo: marca el pago solo después de realizarlo e incluye la referencia. Una tarea pagada no puede volver a pagarse desde el sistema. Mover un evento no elimina el servicio ni sus pagos.

Estos botones registran información: no mueven dinero ni concilian cuentas bancarias.

## 7. Mensajes

Los mensajes se preparan al agendar, al cerrar y al solicitar recordatorios de pago. Puedes revisarlos, editarlos y copiarlos. Configuración → Plantillas permite textos propios en inglés y español.

Sin conexión externa no se envían. Twilio requiere credenciales del negocio y teléfono habilitado. Si se conecta, aparece Enviar SMS en operación real; el cliente debe tener consentimiento registrado. El proveedor puede aceptar un mensaje sin haberlo entregado. No hay envíos desatendidos activos.

## 8. Solicitudes del cliente

Desde Solicitudes → Vista del cliente puedes probar el portal bilingüe. El cliente propone fecha y hora, pero no recibe una confirmación inmediata. Administración revisa la solicitud, fija precio y asigna equipo con Confirmar y asignar.

Para uso externo, registra el permiso del cliente con su correo y vincula su ficha; además debe habilitarse su acceso al sitio privado. Guardar el permiso no invita a nadie automáticamente.

## 9. Airbnb

En Configuración → Conexiones descarga la plantilla CSV. Crea antes el cliente y usa su ID. Campos: externalId, clientId, date (AAAA-MM-DD), time (HH:mm), duration (horas), price (USD), type, status (Programado/Cancelado).

El mismo externalId no crea una segunda tarea. Los cambios de fecha/hora/cancelación generan una alerta y no modifican la agenda hasta que Kros Operations pulse Aplicar cambio. Si hay cruce, primero ajusta el equipo o el horario manualmente.

La importación no es una conexión a Breezeway ni una lectura programada.

## 10. Exportación y acceso

ICS: copia para importar en Google Calendar; no sincronización permanente. CSV: servicios y cobros. JSON: respaldo de los registros, sin incluir los archivos de fotos. Las fotos permanecen en almacenamiento privado; el respaldo JSON referencia sus claves, no contiene sus bytes.

Roles: administradora (operación completa), supervisora (operación y calidad sin importes), cleaner (solo tareas asignadas, sin cobros), cliente (visitas propias y solicitudes). El sitio se entrega privado para Lili.

## Pendientes para operar con Kros Operations

Tarifas y brandbook definitivos; altas de personas reales; permisos externos; credenciales y validación de SMS/Google Calendar; acceso del anfitrión a Breezeway; conexión Quo y respuesta fuera de horario; QuickBooks y conciliación; programación en segundo plano; notificaciones push/reloj. Ninguna de estas conexiones se presenta como activa.

## Calendario y alcances actualizados

En Agenda elige Día, Semana, Mes o Año. La semana comienza en lunes; las flechas avanzan un periodo. Haz clic en una cita para abrirla, en una fecha para ver su día o en una hora libre para crear un servicio. El filtro de equipo funciona en las cuatro vistas. Los horarios usan la zona configurada del negocio.

Servicios y checklists muestra el alcance de cada documento del cliente. Airbnb estándar y Airbnb profunda tienen listas distintas. Los servicios ya iniciados mantienen su alcance original. Touch-up continúa pendiente de definir.

En la ficha de servicio, Incidencias y observaciones permite adjuntar hasta cinco fotos por registro (JPG, PNG o WebP; 6 MB cada una). Puedes documentar daños antes de iniciar la limpieza. Se registra autor, hora de registro y etapa del servicio. Las fotos son privadas del equipo autorizado y no reemplazan las fotos de cierre de Airbnb. No se certifica la fecha de captura de la imagen.

Google Calendar requiere configurar credenciales de la cuenta del negocio. Registra las citas en Kros Operations y usa Sincronizar Calendar en la ficha si está habilitado. Los cambios hechos directamente en Google no se importan y no hay sincronización automática bidireccional. ICS descarga una copia.

Los precios siguen provisionales, como indicó el cliente. Las tarifas mencionadas en los documentos se muestran como referencia y no generan cargos automáticos.


## Administrar servicios y checklists

En **Operación real → Servicios y checklists**, el administrador puede elegir **Nuevo tipo de servicio** o seleccionar uno y pulsar **Editar servicio y checklist**.

- Define el nombre, tarifa base y, opcionalmente, traducciones y referencia.
- Agrega secciones y tareas. Puedes editar, reordenar y quitar tareas; cada sección necesita al menos una.
- Marca si se necesita una foto de cierre. Añade condiciones u observaciones.
- Pulsa **Guardar servicio y checklist**. El tipo estará disponible para agenda, cotizaciones y solicitudes del portal.

Las visitas y cotizaciones ya creadas conservan su checklist y requisito de foto. Editar el catálogo se aplica a registros nuevos. Los trabajadores pueden consultar el catálogo, pero solo los administradores pueden modificarlo. La demostración pública es de solo lectura.

Una tarifa nueva o modificada deja el tabulador pendiente de validación en **Configuración → Tabulador** antes de aprobar cotizaciones reales. Los precios de visitas y cotizaciones existentes no cambian.

## Dirección y medidas en una cotización

La dirección es opcional. Puedes escribir una dirección distinta o usar la registrada para el cliente. Si se omite, se conserva el uso de la dirección del cliente. La dirección específica de la cotización se mantiene al agendar el servicio, sin reemplazar la ficha del cliente.

Con una dirección, **Abrir búsqueda en Zillow** abre una pestaña para localizar la propiedad. En **Importar medidas copiadas de Zillow**, pega el resumen de una sola ficha y pulsa **Rellenar medidas desde el texto**. El sistema reconoce superficie en ft², habitaciones y baños, y recalcula el estimado. Puedes añadir el enlace de referencia y corregir todos los valores manualmente. Los campos faltantes o ambiguos quedan vacíos; no se usan precios por ft² ni superficie de terreno como superficie de la vivienda.

La búsqueda automática por dirección está pendiente de conectar un proveedor de datos. El flujo publicado no consulta Zillow desde el servidor ni afirma verificar los datos copiados. El acceso oficial Zillow/Bridge requiere aprobación y credenciales: https://www.zillowgroup.com/developers/api/public-data/public-records-api/
