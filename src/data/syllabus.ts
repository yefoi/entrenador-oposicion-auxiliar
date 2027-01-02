import type { Block, Scenario, Topic } from '../domain/types.ts'

export const CONTENT_VERSION = 'convocatoria-2026-banco-v2'
export const MIN_QUESTIONS_PER_TOPIC = 24
export const STATE_VERSION = 1
export const OFFICIAL_BOE_URL =
  'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839'
export const BAQUEDANO_URL = 'https://www.baquedano.es/todo.html'
export const OFFICIAL_INAP_URL =
  'https://laadministracionaldia.inap.es/NOTICIA.ASP?id=1521093'

export const examRules = {
  title: 'Ejercicio único · Ingreso libre',
  reference: 'BOE-A-2026-24839 · Anexo V',
  resolvedOn: '24/11/2026',
  publishedOn: '26/11/2026',
  durationMinutes: 120,
  theoryQuestions: 80,
  theoryReserves: 5,
  scenarioQuestions: 20,
  scenarioReserves: 5,
  options: 4,
  penaltyPerError: 1 / 3,
  partOneMinimumCutoff: 24,
  partTwoMinimumDirect: 6,
  targetPartOne: 50,
  targetPartTwo: 12,
  note: 'La Comisión Permanente de Selección fija los cortes y el baremo. Las notas transformadas de la app son orientativas.',
}

export const blocks: Block[] = [
  {
    id: 'I',
    title: 'Organización del Estado y Administración electrónica',
    shortTitle: 'Organización',
    description:
      'Derecho constitucional, función pública y servicios electrónicos.',
    accent: '#6d5dfc',
  },
  {
    id: 'II',
    title: 'Tecnología básica',
    shortTitle: 'Tecnología básica',
    description:
      'Hardware, periféricos, algoritmos, sistemas operativos, bases de datos, IA e inteligencia de negocio.',
    accent: '#117f75',
  },
  {
    id: 'III',
    title: 'Desarrollo de sistemas',
    shortTitle: 'Desarrollo',
    description:
      'Modelado, programación, SQL, arquitectura, web, calidad y control de versiones.',
    accent: '#b55d1f',
  },
  {
    id: 'IV',
    title: 'Sistemas y comunicaciones',
    shortTitle: 'Sistemas y redes',
    description:
      'Administración, nube, seguridad, TCP/IP, Internet, VPN y redes locales.',
    accent: '#c43d62',
  },
]

export const topics: Topic[] = [
  {
    id: 'B1-T01',
    blockId: 'I',
    number: 1,
    title:
      'La Constitución Española de 1978. Derechos y deberes fundamentales. Su garantía y suspensión. La Corona: funciones constitucionales del Rey.',
    focus: 'Derechos, deberes, garantía de derechos y funciones de la Corona.',
  },
  {
    id: 'B1-T02',
    blockId: 'I',
    number: 2,
    title:
      'Las Cortes Generales: atribuciones del Congreso de los Diputados y del Senado. El Tribunal Constitucional: composición y atribuciones. El Defensor del Pueblo.',
    focus: 'Poder Legislativo, Tribunal Constitucional y Defensor del Pueblo.',
  },
  {
    id: 'B1-T03',
    blockId: 'I',
    number: 3,
    title:
      'El Gobierno: composición, nombramiento y cese. Las funciones del Gobierno. Relaciones entre el Gobierno y las Cortes Generales.',
    focus:
      'Composición del Gobierno, investidura, funciones y control parlamentario.',
  },
  {
    id: 'B1-T04',
    blockId: 'I',
    number: 4,
    title:
      'El texto refundido del Estatuto Básico del Empleado Público y demás normativa de aplicación: derechos y deberes, formas de provisión de puestos, promoción interna y carrera profesional; situaciones administrativas, incompatibilidades y régimen sancionador. La Ley 19/2013, de 9 de diciembre, de transparencia, acceso a la información pública y buen gobierno. La Agenda 2030 y los Objetivos de Desarrollo Sostenible.',
    focus:
      'TREBEP, transparencia, buen gobierno y Objetivos de Desarrollo Sostenible.',
  },
  {
    id: 'B1-T05',
    blockId: 'I',
    number: 5,
    title:
      'Políticas de igualdad y contra la violencia de género. Igualdad de trato y no discriminación de las personas LGTBI. Discapacidad y dependencia: régimen jurídico.',
    focus: 'Igualdad, violencia de género, LGTBI, discapacidad y dependencia.',
  },
  {
    id: 'B1-T06',
    blockId: 'I',
    number: 6,
    title:
      'La sociedad de la información. Identidad y firma electrónica: régimen jurídico. El DNI electrónico. La Agenda Digital para España.',
    focus: 'Identidad, firma electrónica, DNI-e y Agenda Digital.',
  },
  {
    id: 'B1-T07',
    blockId: 'I',
    number: 7,
    title:
      'La protección de datos personales y su régimen jurídico: principios, derechos y obligaciones. Derechos digitales. Reglamento europeo de inteligencia artificial y adaptación al ordenamiento español.',
    focus: 'RGPD, LOPDGDD, derechos digitales, Reglamento de IA y AESIA.',
  },
  {
    id: 'B1-T08',
    blockId: 'I',
    number: 8,
    title:
      'Acceso electrónico de los ciudadanos a los servicios públicos y normativa de desarrollo. La gestión electrónica de los procedimientos administrativos: registros, notificaciones y uso de medios electrónicos. Esquema Nacional de Seguridad y de Interoperabilidad. Guías CCN-STIC 800 y normas técnicas de interoperabilidad.',
    focus: 'Procedimiento electrónico, notificaciones, ENS, ENI, guías CCN-STIC 800 y NTI.',
  },
  {
    id: 'B1-T09',
    blockId: 'I',
    number: 9,
    title:
      'Instrumentos para el acceso electrónico a las Administraciones públicas: sedes electrónicas, canales y puntos de acceso, identificación y autenticación. Infraestructuras y servicios comunes en materia de administración electrónica.',
    focus: 'Sede electrónica, Cl@ve, DNI-e y servicios comunes.',
  },
  {
    id: 'B2-T01',
    blockId: 'II',
    number: 1,
    title:
      'Informática básica. Representación y comunicación de la información: elementos constitutivos de un sistema de información. Características y funciones. Arquitectura de ordenadores. Componentes internos de los equipos microinformáticos.',
    focus: 'Representación de datos, arquitectura, CPU, memoria y buses.',
  },
  {
    id: 'B2-T02',
    blockId: 'II',
    number: 2,
    title:
      'Periféricos: conectividad y administración. Elementos de impresión, almacenamiento, visualización, digitalización y videoconferencia.',
    focus: 'Periféricos, puertos, impresión, almacenamiento, escáneres y videoconferencia.',
  },
  {
    id: 'B2-T03',
    blockId: 'II',
    number: 3,
    title:
      'Tipos abstractos y estructuras de datos. Organizaciones de ficheros. Algoritmos. Formatos de información y ficheros.',
    focus: 'Listas, pilas, colas, árboles, grafos, algorítmica y ficheros.',
  },
  {
    id: 'B2-T04',
    blockId: 'II',
    number: 4,
    title:
      'Sistemas operativos: características y elementos constitutivos. Sistemas Windows, Unix y Linux y sistemas operativos para dispositivos móviles.',
    focus: 'Procesos, memoria, archivos, Windows, Unix/Linux y móvil.',
  },
  {
    id: 'B2-T05',
    blockId: 'II',
    number: 5,
    title:
      'Sistemas de gestión de bases de datos relacionales, orientados a objetos y NoSQL: características y componentes.',
    focus: 'Modelos de datos, motores, esquemas, transacciones y repositorios.',
  },
  {
    id: 'B2-T06',
    blockId: 'II',
    number: 6,
    title:
      'Inteligencia artificial. Fundamentos, tecnologías, aplicaciones, riesgos y uso responsable. Inteligencia de negocio, cuadros de mando y sistemas OLTP y OLAP.',
    focus: 'Aprendizaje automático, IA generativa, sesgos, indicadores, OLTP y OLAP.',
  },
  {
    id: 'B3-T01',
    blockId: 'III',
    number: 1,
    title:
      'Modelado de datos, metodologías y reglas. Entidades, atributos y relaciones. Diseño de bases de datos. Diseño lógico y físico. Modelo lógico relacional. Normalización.',
    focus: 'Modelo ER, claves, normalización y diseño lógico/físico.',
  },
  {
    id: 'B3-T02',
    blockId: 'III',
    number: 2,
    title:
      'Lenguajes de programación. Representación de tipos de datos. Operadores. Instrucciones condicionales. Bucles y recursividad. Procedimientos, funciones y parámetros. Vectores y registros. Estructura de un programa.',
    focus: 'Paradigmas, estructuras de control, funciones y tipos de datos.',
  },
  {
    id: 'B3-T03',
    blockId: 'III',
    number: 3,
    title:
      'Lenguajes de interrogación de bases de datos. Estándar ANSI SQL. Procedimientos almacenados. Eventos y disparadores.',
    focus: 'Consultas, joins, agregación, DDL, procedimientos y disparadores.',
  },
  {
    id: 'B3-T04',
    blockId: 'III',
    number: 4,
    title:
      'Diseño y programación orientada a objetos. Objetos, clases, herencia, métodos, sobrecarga. Ventajas e inconvenientes. Patrones de diseño y UML.',
    focus: 'Pilares de POO, patrones, principios SOLID y UML.',
  },
  {
    id: 'B3-T05',
    blockId: 'III',
    number: 5,
    title:
      'Arquitectura Java EE/Jakarta EE y plataforma .NET: componentes, persistencia y seguridad. Características, elementos, lenguajes y funciones. Desarrollo de interfaces.',
    focus:
      'Jakarta EE, .NET, componentes, persistencia, seguridad e interfaces.',
  },
  {
    id: 'B3-T06',
    blockId: 'III',
    number: 6,
    title:
      'Arquitectura de sistemas cliente/servidor y multicapas: componentes y operación. Arquitecturas de servicios web y protocolos asociados.',
    focus: 'Capas, MVC, API, servicios web, REST y software intermedio.',
  },
  {
    id: 'B3-T07',
    blockId: 'III',
    number: 7,
    title:
      'Aplicaciones web. Desarrollo front-end y en servidor, multiplataforma y multidispositivo. HTML, XML y sus derivaciones. Navegadores y lenguajes de programación web y de script.',
    focus: 'HTML, CSS, JavaScript, XML, navegador y diseño adaptable.',
  },
  {
    id: 'B3-T08',
    blockId: 'III',
    number: 8,
    title:
      'Accesibilidad, diseño universal y usabilidad. Acceso y usabilidad de las tecnologías, productos y servicios relacionados con la sociedad de la información. Confidencialidad y disponibilidad de la información en puestos de usuario final. Conceptos de seguridad en el desarrollo de los sistemas.',
    focus: 'WCAG, diseño universal, privacidad, disponibilidad y seguridad.',
  },
  {
    id: 'B3-T09',
    blockId: 'III',
    number: 9,
    title:
      'Repositorios: estructura y actualización. Generación de código y documentación. Metodologías clásicas y ágiles. Modelos y herramientas de integración continua. Pruebas. Programas para control de versiones. Plataformas de desarrollo colaborativo de software.',
    focus: 'Git, enfoques clásicos y ágiles, pruebas, documentación e integración continua.',
  },
  {
    id: 'B4-T01',
    blockId: 'IV',
    number: 1,
    title:
      'Administración del sistema operativo y software de base. Actualización, mantenimiento y reparación del sistema operativo.',
    focus:
      'Windows y Linux, servicio, registros, consola, paquetes y recuperación.',
  },
  {
    id: 'B4-T02',
    blockId: 'IV',
    number: 2,
    title:
      'Administración de bases de datos. Sistemas de almacenamiento y su virtualización. Políticas, sistemas y procedimientos de backup y recuperación. Backup de sistemas físicos y virtuales. Virtualización de sistemas y de puestos.',
    focus:
      'Copias de seguridad, RAID, volúmenes, NFS, VM, VDI y alta disponibilidad.',
  },
  {
    id: 'B4-T03',
    blockId: 'IV',
    number: 3,
    title:
      'Administración de servidores de correo electrónico y sus protocolos. Administración de contenedores y microservicios. Computación en nube. IaaS, PaaS y SaaS. Nubes privadas, públicas e híbridas.',
    focus: 'SMTP, IMAP, POP3, contenedores, microservicios y modelos de nube.',
  },
  {
    id: 'B4-T04',
    blockId: 'IV',
    number: 4,
    title:
      'Administración de redes de área local. Gestión de usuarios. Gestión de dispositivos. Monitorización y control de tráfico.',
    focus:
      'Segmentación, conmutadores, VLAN, enlaces, monitorización y diagnóstico de averías.',
  },
  {
    id: 'B4-T05',
    blockId: 'IV',
    number: 5,
    title:
      'Conceptos de seguridad de los sistemas de información. Seguridad física. Seguridad lógica. Amenazas y vulnerabilidades. Técnicas criptográficas y protocolos seguros. Mecanismos de firma digital. Infraestructura física de un CPD: acondicionamiento y equipamiento. Sistemas de gestión de incidencias. Control remoto de puestos de usuario.',
    focus: 'CPD, controles, amenazas, criptografía, firma e incidentes.',
  },
  {
    id: 'B4-T06',
    blockId: 'IV',
    number: 6,
    title:
      'Medios de transmisión. Modos de comunicación. Equipos terminales y equipos de interconexión y conmutación. Redes de comunicaciones. Redes de conmutación y difusión. Comunicaciones móviles e inalámbricas.',
    focus:
      'Sistemas simplex/half/full duplex, cableado, Switching, WLAN y móvil.',
  },
  {
    id: 'B4-T07',
    blockId: 'IV',
    number: 7,
    title:
      'El modelo TCP/IP y el modelo de referencia de interconexión de sistemas abiertos (OSI) de ISO. Protocolos TCP/IP.',
    focus: 'Capas OSI/TCP-IP, encapsulación, ICMP, ARP y protocolos.',
  },
  {
    id: 'B4-T08',
    blockId: 'IV',
    number: 8,
    title:
      'Internet: arquitectura de red. Origen, evolución y estado actual. Principales servicios. Protocolos HTTP, HTTPS y SSL/TLS.',
    focus:
      'Internet, DNS, HTTP, HTTPS, certificados, cookies y extremos seguros.',
  },
  {
    id: 'B4-T09',
    blockId: 'IV',
    number: 9,
    title:
      'Seguridad y protección en redes de comunicaciones. Seguridad perimetral. Acceso remoto seguro a redes. Redes privadas virtuales (VPN). Seguridad en el puesto del usuario.',
    focus:
      'Perímetro, cortafuegos, servidor bastion, VPN, punto final y confianza cero.',
  },
  {
    id: 'B4-T10',
    blockId: 'IV',
    number: 10,
    title:
      'Redes locales. Tipología. Técnicas de transmisión. Métodos de acceso. Dispositivos de interconexión.',
    focus:
      'Topologías, Ethernet, CSMA/CD, concentradores, conmutadores, enrutadores y puentes.',
  },
]

export const scenarios: Scenario[] = [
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
REQ-06  Servicio 24x7 salvo mantenimiento mensual programado     Alta
REQ-07  Cada documento pertenece a una única solicitud           Alta
        Una solicitud admite de cero a cinco documentos.
REQ-08  Aviso al superar 10 días completos en estado PENDIENTE   Media`,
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

El diseño inicial solo impone la clave principal. En la muestra,
cada NIF identifica a un ciudadano y cada código a un trámite.
Una repetición se marca para revisión, sin bloquear el alta.

Muestra completa para las consultas (se omiten columnas)
id_solicitud  nif_ciudadano  codigo_tramite  estado     plazo_tramite
101           N1             A               PENDIENTE  10
102           N2             A               RESUELTA   10
103           N1             A               RESUELTA   10
104           N2             B               PENDIENTE  20
105           N3             C               PENDIENTE  NULL
N1, N2 y N3 son seudónimos. Los identificadores SQL se crearon
sin comillas. Los ejemplos se ejecutan de forma independiente.`,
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
Integración            GitHub Actions       Pruebas y despliegue
Cliente web            HTML y JavaScript    UTF-8 y JSON`,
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
DELETE  /solicitudes/{id}           204     Anulación de la solicitud
El acceso al expediente propio se comprueba en el servidor.
GET de la solicitud 104 devuelve ETag: "v6". La aplicación
exige If-Match para actualizar. La representación es JSON.`,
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
        body: `$ git log --graph --oneline --decorate --all -4
* 8f2c1a4 (HEAD -> main) Actualiza el contrato de la API
* 3d91b02 Añade la validación del NIF
| * a4e77c1 (correccion-plazo) Corrige el cálculo del plazo
|/
* 1c05d90 Sube la versión del conector

$ git status
En la rama main
Cambios no preparados para la confirmación:
        modificado: src/api/EstadoResource.java

$ pipeline
etapa compilar    correcto   12 s
etapa pruebas     FALLO      38 s   2 pruebas fallidas
etapa desplegar   omitida        -   no se ejecuta si fallan las pruebas
La tarea desplegar declara needs: pruebas, sin condición adicional.`,
      },
      {
        title: 'Piloto de detección de duplicados y cola de revisión',
        kind: 'tabla',
        body: `Lote de evaluación independiente del modelo propuesto
                            Duplicada real    No duplicada real
Genera alerta                      24                  6
No genera alerta                   16                194

La cola de revisión FIFO contiene 101, 103 y 105 (en ese orden).
El panel mensual consolida expedientes por trámite, provincia y mes.
El alta y todos sus documentos deben confirmarse en una transacción.`,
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
99    10.20.99.0/28    255.255.255.240   10.20.99.1        Gestión de red
La puerta de enlace también ocupa una dirección útil en cada red.
El servidor de aplicación es portal. El correo se aloja en otro
equipo, sin base de datos. PostgreSQL solo debe aceptar TCP local.`,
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
Gi1/0/5         0      0

Tarjeta conectada a Gi1/0/3: 100 Mb/s, full dúplex fijo.
El troncal Gi1/0/24 lleva las VLAN 10 y 20 etiquetadas.
Muestra de tráfico útil de Gi1/0/5 en 8 s: 50 000 000 bytes
recibidos. Cada puerto de acceso enlaza un único equipo.`,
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
COPIA-BD        WAL continuo                  30 días     NAS de la sede
Los dos primeros trabajos cubren ficheros. Para PostgreSQL se
conservan también copias base diarias a las 00:00 durante 30 días.
El miércoles se verifican las copias anteriores al fallo.
Objetivo de recuperación desde el primer aviso: 90 minutos.`,
      },
      {
        title: 'Registro de actuaciones del incidente INC-4471',
        kind: 'tabla',
        body: `Hora   Actuación                                    Responsable
09:12  Usuarios avisan de lentitud general             -
09:20  Se abre la incidencia INC-4471                  Guardia
09:35  Se detectan errores en Gi1/0/3 de SW-ACCESO-1    Guardia
10:05  Se reinicia el servidor sin capturar la RAM      Guardia
10:40  Se restablece el servicio                       Equipo
11:15  Se copian los registros a un equipo local       Guardia
No se anotan las transferencias posteriores de custodia.`,
      },
      {
        title: 'Monitorización y propuesta de continuidad',
        kind: 'tabla',
        body: `Fichero diario de métricas sin comprimir: 2 048 registros de
512 bytes cada uno, sin cabecera ni separadores.
Muestra de alarmas (de más antigua a más reciente):
A1 puerto, A2 disco, A3 servicio. La consola deshace por pila.
Índice de incidencias: árbol B sobre fecha y hora de apertura.
Modelo de alertas: 80 incidencias reales, detecta 60 y genera
además 20 avisos falsos. El resto de los eventos son normales.
Se estudia un proveedor de nube con máquinas virtuales donde
el organismo gestionará sistema operativo, datos y aplicaciones.
El portal de respaldo usará Kubernetes. Se quiere retirar del
tráfico a un pod temporalmente saturado sin reiniciarlo.`,
      },
    ],
  },
]
