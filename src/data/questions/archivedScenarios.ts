import type { Scenario } from '../../domain/types'

// Conserva las tablas y salidas con las que se respondieron los intentos anteriores.
export const archivedScenarios: Scenario[] = [
  {
    id: 'III',
    blockId: 'III',
    title: 'Portal de servicios al ciudadano',
    context:
      'Un organismo necesita modernizar un portal de trámites con una arquitectura de tres capas, base de datos relacional, API, control de versiones y pruebas automatizadas.',
    tasks: [
      'Modela y normaliza los datos de usuarios y trámites.',
      'Selecciona componentes y persistencia en un entorno Jakarta EE o .NET.',
      'Diseña servicios web y una interfaz accesible y adaptable.',
      'Planifica repositorios, pruebas, integración y despliegue.',
    ],
    // El dossier del caso. Cada pregunta del supuesto se responde cruzando
    // estos documentos, igual que en el bloque IV.
    materials: [
      {
        title: 'Requisitos funcionales del portal',
        kind: 'tabla',
        body: `Id      Requisito                                              Prioridad
REQ-01  Registro de ciudadanos con identificación electrónica    Alta
REQ-02  Presentación de solicitudes con documentación adjunta    Alta
REQ-03  Consulta del estado de los expedientes propios           Alta
REQ-04  Atención en las lenguas cooficiales de la comunidad      Media
REQ-05  Detección de solicitudes duplicadas por NIF y trámite    Media
REQ-06  Disponibilidad 24x7 salvo ventana mensual de manteni-
        miento programada                                       Alta`,
      },
      {
        title: 'Modelo de datos propuesto por el equipo',
        kind: 'tabla',
        body: `SOLICITUD
  id_solicitud        entero, clave principal
  nif_ciudadano       texto(9)
  nombre_ciudadano    texto(60)
  correo_ciudadano    texto(80)
  codigo_tramite      texto(8)
  nombre_tramite      texto(60)
  plazo_tramite       entero (días)
  fecha_presentacion  fecha
  estado              texto(12)

El equipo no ha definido ninguna otra tabla ni restricción.`,
      },
      {
        title: 'Inventario técnico acordado',
        kind: 'tabla',
        body: `Componente            Versión              Observación
JDK                   21 LTS               Plataforma de ejecución
Jakarta EE            10                   Servlets, CDI y REST
Motor de base          PostgreSQL 16        Relacional
Mapeo objeto-relacional JPA 3.1 (Hibernate) Persistencia
Repositorio            Git                  Rama principal protegida
Integración            Pipeline en cada push Pruebas y despliegue`,
      },
      {
        title: 'Contrato de la API de solicitudes',
        kind: 'tabla',
        body: `Método  Ruta                        Código  Descripción
POST    /solicitudes                201     Alta de una solicitud
GET     /solicitudes/{id}           200     Consulta de una solicitud
GET     /solicitudes?nif=...        200     Listado por ciudadano
PUT     /solicitudes/{id}           200     Sustitución completa
PATCH   /solicitudes/{id}/estado    200     Cambio de estado
DELETE  /solicitudes/{id}           204     Anulación de la solicitud`,
      },
      {
        title: 'Informe de accesibilidad del portal (WCAG 2.2 AA)',
        kind: 'tabla',
        body: `Criterio                          Resultado  Detalle
Contraste de texto normal         4,1:1      Por debajo del mínimo
Etiqueta asociada en los campos   Correcto   -
Navegación por teclado del menú   Fallo      El submenú no recibe el foco
Texto alternativo en imágenes     Parcial    3 imágenes informativas sin texto
Jerarquía de encabezados          Correcto   -`,
      },
      {
        title: 'Estado del repositorio y de la integración',
        kind: 'salida',
        body: `$ git log --oneline -4
8f2c1a4 (HEAD -> main) Actualiza el contrato de la API
3d91b02 Anade la validacion del NIF
a4e77c1 (correccion-plazo) Corrige el calculo del plazo
1c05d90 Sube la version del conector

$ git status
En la rama main
Cambios no preparados para la confirmacion:
        modificado: src/api/EstadoResource.java

$ pipeline
etapa compilar    correcto   12 s
etapa pruebas     FALLO      38 s   2 pruebas fallidas
etapa desplegar   omitida        -   no se ejecuta si fallan las pruebas`,
      },
    ],
  },
  {
    id: 'IV',
    blockId: 'IV',
    title: 'Incidente en un servicio corporativo',
    context:
      'Tras un pico de tráfico, usuarios reportan lentitud. Un switch y un servidor de correo requieren análisis, mientras el equipo debe preservar evidencias y recuperar el servicio.',
    tasks: [
      'Analiza tráfico, direccionamiento, DNS y conectividad.',
      'Investiga autenticación, correo, cortafuegos y exposición de servicios.',
      'Aplica copias, virtualización, seguridad física y procedimientos de incidencia.',
      'Documenta causa, contención, recuperación y prevención.',
    ],
    materials: [
      {
        title: 'Plan de direccionamiento de la sede',
        kind: 'tabla',
        body: `VLAN  Red              Máscara           Puerta de enlace  Uso
10    10.20.10.0/26    255.255.255.192   10.20.10.1        Puestos de gestión
20    10.20.20.0/27    255.255.255.224   10.20.20.1        Servidores de aplicación
30    10.20.30.0/30    255.255.255.252   10.20.30.1        Enlace con sede remota
99    10.20.99.0/28    255.255.255.240   10.20.99.1        Gestión de red`,
      },
      {
        title: 'Estado del conmutador de acceso',
        kind: 'salida',
        body: `SW-ACCESO-1# show interfaces status
Port      Estado        Velocidad  Dúplex  VLAN
Gi1/0/1   conectado     1000       full    10
Gi1/0/2   conectado     1000       full    10
Gi1/0/3   conectado      100       half    10
Gi1/0/4   no conectado       -        -    -
Gi1/0/5   conectado     1000       full    20
Gi1/0/24  conectado     1000       full    trunk

SW-ACCESO-1# show interfaces counters errors
Port      CRC/FCS   Late
Gi1/0/2         0      0
Gi1/0/3      1482    517
Gi1/0/5         0      0`,
      },
      {
        title: 'Diagnóstico del servidor de aplicación',
        kind: 'salida',
        body: `$ systemctl status app-portal
● app-portal.service - Portal de trámites
     Active: failed (Result: exit-code)
    Process: ExecStart=/opt/portal/app (code=exited, status=1)

$ journalctl -u app-portal -n 2 --no-pager
app-portal[1183]: FATAL: no puede conectar con 10.20.20.9:5432

$ ss -tulpn | grep LISTEN
tcp  LISTEN 0.0.0.0:443    users:(("nginx",pid=901))
tcp  LISTEN 0.0.0.0:22     users:(("sshd",pid=744))
tcp  LISTEN 127.0.0.1:5432 users:(("postgres",pid=1180))

$ df -h /var
S.archivos  Tam.  Usado  Disp.  Uso%  Montaje
/dev/sda2    40G    39G     0G  100%  /var`,
      },
      {
        title: 'Registros publicados del dominio',
        kind: 'tabla',
        body: `Tipo  Nombre                    Valor
MX    organismo.gob             correo.organismo.gob (prioridad 10)
TXT   organismo.gob             v=spf1 include:_spf.organismo.gob -all
TXT   _dmarc.organismo.gob      v=DMARC1; p=quarantine; rua=mailto:dmarc@organismo.gob
A     portal.organismo.gob      10.20.20.5
A     correo.organismo.gob      10.20.20.9`,
      },
      {
        title: 'Plan de copias vigente',
        kind: 'tabla',
        body: `Trabajo         Tipo        Frecuencia              Retención   Destino
COPIA-COMPLETA  Completa    Domingo 01:00           8 semanas   Cinta en caja fuerte
COPIA-DIARIA    Diferencial Lunes a sábado 01:00    7 días      NAS de la sede
COPIA-BD        Registro continuo             30 días     NAS de la sede`,
      },
      {
        title: 'Registro de actuaciones del incidente INC-4471',
        kind: 'tabla',
        body: `Hora   Actuación                                    Responsable
09:12  Usuarios avisan de lentitud general             -
09:20  Se abre la incidencia INC-4471                  Guardia
09:35  Se detectan errores en Gi1/0/3 de SW-ACCESO-1    Guardia
10:05  Se reinicia el servidor de aplicación            Guardia
10:40  Se restablece el servicio                       Equipo
11:15  Se copian los registros a un equipo local       Guardia`,
      },
    ],
  },
]
