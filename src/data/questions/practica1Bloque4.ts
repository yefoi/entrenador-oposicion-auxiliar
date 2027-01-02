import type { Question } from '../../domain/types.ts'

export const practica1Bloque4: Question[] = [
  {
    "id": "B4-T01-Q43",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "¿Qué suborden de systemctl consulta el estado de habilitación de una unidad para su activación, aunque esté ahora detenida?",
    "options": [
      "is-system-running",
      "is-active",
      "is-failed",
      "is-enabled"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Informa del estado general del sistema.",
      "Comprueba la actividad actual de la unidad.",
      "Examina si la unidad se encuentra en estado de fallo.",
      ""
    ],
    "explanation": "La consulta distingue estados de habilitación como enabled, disabled y masked.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de systemctl, is-enabled",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q44",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Mientras se reproduce una incidencia, ¿qué opción de journalctl mantiene la consulta abierta y muestra cada entrada según llega?",
    "options": [
      "--no-pager",
      "--follow",
      "--reverse",
      "--utc"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Desactiva el paginador del terminal.",
      "",
      "Invierte el orden de las entradas disponibles.",
      "Presenta las horas en tiempo universal."
    ],
    "explanation": "El seguimiento sigue imprimiendo los mensajes nuevos del diario.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de journalctl, --follow",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q45",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "En Debian se quiere retirar un paquete y sus ficheros de configuración gestionados por dpkg. ¿Qué operación se solicita?",
    "options": [
      "--configure",
      "--remove",
      "--purge",
      "--unpack"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Termina de configurar los paquetes desempaquetados.",
      "La retirada deja los ficheros de configuración para una reinstalación.",
      "",
      "Desempaqueta el archivo sin completar la configuración."
    ],
    "explanation": "La purga elimina también los archivos de configuración del paquete que dpkg conserva tras la retirada ordinaria.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Debian, manual de dpkg, --purge",
    "sourceUrl": "https://manpages.debian.org/trixie/dpkg/dpkg.1.es.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q46",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Un técnico quiere dejar en la caché los paquetes necesarios para una instalación con apt-get, posponiendo el desempaquetado. ¿Qué opción utiliza?",
    "options": [
      "--simulate",
      "--reinstall",
      "--no-download",
      "--download-only"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Calcula las acciones sin descargar los archivos.",
      "Solicita reinstalar un paquete ya presente.",
      "Impide obtener nuevos archivos y obliga a usar los disponibles.",
      ""
    ],
    "explanation": "APT obtiene los archivos y aplaza las operaciones de instalación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Debian, manual de apt-get, --download-only",
    "sourceUrl": "https://manpages.debian.org/trixie/apt/apt-get.8.es.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q47",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Con GNU df, ¿qué lista de campos presenta en este orden el sistema de archivos de origen, los bloques disponibles y el punto de montaje?",
    "options": [
      "target,avail,source",
      "source,iavail,target",
      "source,avail,target",
      "source,size,target"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Intercambia el punto de montaje y el dispositivo de origen.",
      "iavail cuenta los nodos i disponibles en lugar de los bloques.",
      "",
      "size muestra la capacidad total en vez del espacio disponible."
    ],
    "explanation": "source identifica el origen, avail mide lo disponible y target señala dónde está montado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "GNU Coreutils, df, --output",
    "sourceUrl": "https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q48",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "En Windows se ha programado una intervención para corregir errores lógicos en un volumen que puede bloquearse. ¿Qué parámetro de chkdsk solicita esa reparación sin pedir la búsqueda de sectores defectuosos?",
    "options": [
      "/f",
      "/v",
      "/i",
      "/r"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Pide información detallada durante la comprobación.",
      "Reduce la exhaustividad de la comprobación de índices en NTFS.",
      "Incluye la búsqueda de sectores dañados y el intento de rescatar información legible."
    ],
    "explanation": "Con /f se corrigen los errores del volumen si se consigue el bloqueo necesario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, comprobación de volúmenes, parámetro /f",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/chkdsk",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q49",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Se actualiza el ejecutable de un servicio. Debe reiniciarse si está activo y permanecer detenido si ya lo estaba. ¿Qué orden de systemctl se ajusta a esa política?",
    "options": [
      "reload",
      "try-restart",
      "reload-or-restart",
      "restart"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Solicita recargar la configuración dentro del servicio en marcha.",
      "",
      "Puede recargar la configuración sin sustituir el proceso e iniciar una unidad inactiva.",
      "También inicia las unidades previamente inactivas."
    ],
    "explanation": "Condiciona la parada y el inicio posterior a que la unidad estuviese en ejecución.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de systemctl, try-restart",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q50",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "¿Qué dos opciones de journalctl permiten delimitar un intervalo de tiempo mediante dos fechas y horas concretas?",
    "options": [
      "--priority y --facility",
      "--lines y --reverse",
      "--boot y --unit",
      "--since y --until"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Filtran por nivel de prioridad y categoría de registro.",
      "Limitan la cantidad y alteran el orden de los mensajes.",
      "Seleccionan un arranque y una unidad del sistema.",
      ""
    ],
    "explanation": "Marcan respectivamente los límites inferior y superior de las entradas que se muestran.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de journalctl, --since y --until",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q55",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Una actualización de Debian se interrumpe tras desempaquetar los archivos. ¿Qué orden configura el conjunto de paquetes pendientes ya desempaquetados?",
    "options": [
      "dpkg --get-selections",
      "dpkg --list",
      "dpkg --configure -a",
      "dpkg --verify"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Extrae los estados de selección de la base de datos de paquetes.",
      "Enumera paquetes y estados sin ejecutar las tareas pendientes.",
      "",
      "Contrasta información de los archivos instalados con los metadatos de dpkg."
    ],
    "explanation": "La opción -a aplica la configuración a todos los paquetes desempaquetados aún pendientes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Debian, manual de dpkg, --configure",
    "sourceUrl": "https://manpages.debian.org/trixie/dpkg/dpkg.1.es.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q56",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "El servicio de informes usa Type=notify. El servidor ya ha abierto sus ficheros y puede atender peticiones. ¿Qué notificación de systemd señala que el arranque ha terminado?",
    "options": [
      "READY=1",
      "RELOADING=1",
      "STOPPING=1",
      "WATCHDOG=1"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Comunica que el servicio está recargando su configuración.",
      "Anuncia el comienzo de la detención ordenada.",
      "Esa señal acredita actividad ante el supervisor periódico."
    ],
    "explanation": "La notificación de disponibilidad permite que systemd dé por finalizada la fase de arranque.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "systemd, unidades de servicio, Type=notify",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q57",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Una unidad de tipo oneshot finaliza correctamente su única orden. Con RemainAfterExit=yes y sin otros procesos, ¿cómo considera systemd a la unidad después del arranque?",
    "options": [
      "Activa con la orden finalizada",
      "Activándose hasta recibir READY=1",
      "Inactiva a la espera de activación",
      "Fallida por ausencia de proceso principal"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La espera de esa notificación corresponde a servicios de tipo notify.",
      "Esa transición es la esperable en un oneshot sin conservación del estado activo.",
      "En una tarea puntual es normal que la orden termine con éxito."
    ],
    "explanation": "RemainAfterExit mantiene el estado activo después de que salgan los procesos de la unidad.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "systemd, unidades de servicio, RemainAfterExit",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T01-Q58",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "En apt-get con opciones predeterminadas, una actualización exige retirar un paquete para resolver un conflicto de dependencias. ¿Qué operación de actualización puede proponer esa retirada?",
    "options": [
      "update",
      "dist-upgrade",
      "autoclean",
      "upgrade"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Regenera los índices locales con información de los repositorios.",
      "",
      "Limpia de la caché archivos de paquetes que ya no pueden descargarse.",
      "La actualización ordinaria de apt-get mantiene los paquetes instalados si hay que retirar otros."
    ],
    "explanation": "El resolvedor de dist-upgrade contempla cambios de dependencias que requieren eliminar paquetes.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Debian, manual de apt-get, dist-upgrade",
    "sourceUrl": "https://manpages.debian.org/trixie/apt/apt-get.8.es.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q43",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "¿Qué utilidad de PostgreSQL 18 obtiene una copia física base de un clúster en ejecución mediante el protocolo de replicación?",
    "options": [
      "pg_restore",
      "pg_dumpall",
      "pg_dump",
      "pg_basebackup"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Reconstruye objetos desde un archivo lógico de pg_dump.",
      "Exporta en SQL las bases y los objetos globales del clúster.",
      "Genera una copia lógica de una base de datos concreta.",
      ""
    ],
    "explanation": "Esta herramienta obtiene el clúster completo para preparar una réplica o iniciar una recuperación.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_basebackup, descripción",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgbasebackup.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q44",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Un grupo de volúmenes de LVM ya tiene espacio disponible. ¿Qué orden crea en él un nuevo volumen lógico?",
    "options": [
      "pvcreate",
      "lvcreate",
      "vgextend",
      "lvextend"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Prepara un disco o una partición para usarlo como volumen físico.",
      "",
      "Añade volúmenes físicos a un grupo existente.",
      "Amplía el tamaño de un volumen lógico ya creado."
    ],
    "explanation": "La orden asigna espacio dentro del grupo para definir el volumen lógico.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, gestor de volúmenes lógicos LVM2, comandos de administración",
    "sourceUrl": "https://man7.org/linux/man-pages/man8/lvm.8.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q45",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Se comparan matrices Linux md formadas por seis discos idénticos. ¿Qué nivel de los indicados tolera la pérdida simultánea de dos discos cualesquiera mediante doble paridad?",
    "options": [
      "RAID 0",
      "RAID 4",
      "RAID 6",
      "RAID 5"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El reparto en bandas de RAID 0 carece de redundancia.",
      "Tiene un solo disco de paridad y admite una pérdida.",
      "",
      "La paridad está distribuida pero permite perder un solo miembro."
    ],
    "explanation": "Los dos conjuntos de información de redundancia de RAID 6 permiten reconstruir las dos pérdidas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, niveles RAID de md, apartado RAID6",
    "sourceUrl": "https://man7.org/linux/man-pages/man4/md.4.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q46",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "El equipo de desarrollo necesita reproducir tablas y restricciones de una base PostgreSQL sin copiar filas de producción. ¿Qué opción de pg_dump cumple el encargo?",
    "options": [
      "--schema-only",
      "--data-only",
      "--no-privileges",
      "--no-owner"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Obtiene el contenido de las tablas en vez de sus definiciones.",
      "Suprime órdenes de concesión y revocación de privilegios.",
      "Omite las instrucciones sobre propiedad, pero mantiene las filas."
    ],
    "explanation": "Se exportan las definiciones de los objetos y se omiten los datos almacenados.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_dump, --schema-only",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgdump.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q47",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Además de recuperar espacio reutilizable en una tabla de PostgreSQL, se quieren actualizar las estadísticas que usa el planificador. ¿Qué opción se añade a VACUUM?",
    "options": [
      "ANALYZE",
      "VERBOSE",
      "SKIP_LOCKED",
      "FREEZE"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Aumenta el detalle de los mensajes emitidos durante el mantenimiento.",
      "Indica que se omitan relaciones si no se puede adquirir el bloqueo inicial.",
      "Solicita una congelación más agresiva de versiones de fila."
    ],
    "explanation": "La operación de análisis recopila estadísticas sobre la distribución de los datos de las columnas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, VACUUM, opción ANALYZE",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-vacuum.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q48",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "En Hyper-V se quiere conservar el estado de la memoria de una máquina virtual en ejecución para reproducir una prueba. ¿Qué tipo de punto de control incluye ese estado?",
    "options": [
      "De producción con congelación de ficheros",
      "De producción sin alternativa estándar",
      "Estándar",
      "De producción con VSS"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La congelación en Linux coordina las escrituras a disco y omite la memoria.",
      "Al prohibir la alternativa, el fallo del punto de producción no genera una captura de memoria.",
      "",
      "VSS ayuda a generar un estado coherente de los datos sin capturar la RAM."
    ],
    "explanation": "El punto de control estándar captura el estado de la máquina virtual incluida la memoria.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, puntos de control de Hyper-V, punto de control estándar",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows-server/virtualization/hyper-v/checkpoints",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q49",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Se edita el índice de un archivo de copia de PostgreSQL para seleccionar y reordenar objetos. ¿Qué opción de pg_restore aplica ese fichero ya editado?",
    "options": [
      "--list",
      "--use-list",
      "--file",
      "--section"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Produce el índice inicial para que se pueda editar.",
      "",
      "Selecciona el destino de la salida generada por la restauración.",
      "Restringe la operación a secciones como data o post-data."
    ],
    "explanation": "pg_restore procesa los elementos indicados en la lista en el orden que esta establece.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_restore, --use-list",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgrestore.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q50",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Al iniciar pg_basebackup se quiere distribuir en el tiempo la escritura del punto de control inicial. ¿Qué ajuste lo solicita?",
    "options": [
      "--wal-method=stream",
      "--checkpoint=fast",
      "--checkpoint=spread",
      "--wal-method=fetch"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Abre una transmisión de WAL paralela al envío de los datos.",
      "El modo rápido pide un punto de control inmediato.",
      "",
      "Determina cuándo se recopilan los registros de escritura anticipada."
    ],
    "explanation": "El modo spread reparte el trabajo del punto de control en lugar de solicitar su ejecución inmediata.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_basebackup, --checkpoint",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgbasebackup.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q55",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "En un pool fino LVM, lvs indica Data%=43 y Meta%=96. ¿Qué componente está más próximo a agotar su capacidad?",
    "options": [
      "El área de datos del pool",
      "El espacio físico del grupo completo",
      "El sistema de archivos del invitado",
      "El área de metadatos del pool"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Data% sitúa el consumo físico de datos en el 43 %.",
      "Los porcentajes se refieren al pool sin indicar cuánto queda libre en el grupo de volúmenes.",
      "Su nivel de uso se consulta dentro del invitado y no se deduce de Meta%.",
      ""
    ],
    "explanation": "Meta% mide la proporción usada para gestionar las asignaciones del pool, que ya alcanza el 96 %.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, volúmenes de aprovisionamiento fino, monitorización del pool",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/lvmthin.7.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q56",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Se restaura un archivo personalizado de PostgreSQL 18 con pg_restore --jobs=4. ¿Qué requisito es incompatible con esa restauración paralela?",
    "options": [
      "Leer la copia desde un archivo normal",
      "Aplicar todo en una sola transacción",
      "Conectar con una base de destino",
      "Crear índices con varios trabajos"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Un fichero normal permite el acceso requerido por los procesos paralelos.",
      "",
      "La conexión directa es el modo en que se ejecuta la restauración paralela.",
      "La creación de índices figura entre las tareas que se pueden repartir."
    ],
    "explanation": "Los trabajos paralelos usan conexiones independientes y excluyen la opción --single-transaction.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_restore, opciones --jobs y --single-transaction",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgrestore.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q57",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Se conserva una copia base íntegra del lunes. Falta un segmento de WAL del martes posterior a la copia y necesario para alcanzar el miércoles. Sin otras copias ni réplicas, ¿qué impide llegar al miércoles?",
    "options": [
      "El cambio de día de la copia base",
      "La falta de un índice de pg_restore",
      "La ausencia de un volcado lógico del lunes",
      "La discontinuidad en el registro de cambios"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es válido reproducir movimientos de días sucesivos sobre una misma copia.",
      "Ese índice corresponde a archivos de copia de tipo lógico.",
      "La copia física y el registro continuo bastarían sin un volcado lógico.",
      ""
    ],
    "explanation": "La recuperación física necesita una secuencia continua de WAL hasta el objetivo. Un hueco necesario detiene la reproducción.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, archivado continuo y recuperación a un instante, restauración mediante archivado continuo",
    "sourceUrl": "https://www.postgresql.org/docs/18/continuous-archiving.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T02-Q58",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Un grupo Linux md RAID 5 tiene cinco discos activos de 2 TB y un sexto disco igual en reserva. Sin contar metadatos, ¿cuál es su capacidad útil nominal antes de un fallo?",
    "options": [
      "8 TB",
      "10 TB",
      "12 TB",
      "6 TB"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Suma los cinco miembros activos sin descontar la paridad.",
      "Contabiliza los seis discos como si todos aportaran datos útiles.",
      "Descuenta dos discos de paridad de los cinco activos, como en RAID 6."
    ],
    "explanation": "De los cinco miembros activos se descuenta el equivalente a uno por la paridad. La reserva no suma capacidad útil.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, niveles RAID de md, apartado RAID5",
    "sourceUrl": "https://man7.org/linux/man-pages/man4/md.4.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q43",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "¿Qué campo permite sugerir al destinatario una dirección de respuesta distinta de la que figura en From?",
    "options": [
      "Reply-To",
      "Sender",
      "Message-ID",
      "Return-Path"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Identifica al agente responsable de transmitir el mensaje.",
      "Aporta un identificador a la versión concreta del mensaje.",
      "Recoge la ruta de retorno del sobre al efectuar la entrega final."
    ],
    "explanation": "En Reply-To se indican los buzones a los que el autor propone enviar las respuestas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5322 (Formato de mensajes de Internet), apartado 3.6.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5322.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q44",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un proceso de Kubernetes debe ejecutar una tarea por lotes hasta completarla con éxito y después terminar. ¿Qué recurso está diseñado para ello?",
    "options": [
      "Service",
      "Deployment",
      "Job",
      "DaemonSet"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Proporciona un punto de acceso a un conjunto de destinos de red.",
      "Gestiona réplicas y actualizaciones de una carga que debe mantenerse disponible.",
      "",
      "Mantiene un pod en cada nodo que cumpla las condiciones previstas."
    ],
    "explanation": "El controlador de Job crea pods y sigue el número de terminaciones satisfactorias de la tarea.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, trabajos, concepto de Job",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/controllers/job/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q45",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Varias administraciones comparten una nube reservada a organismos con los mismos requisitos de misión y cumplimiento. Según NIST, ¿qué modelo de despliegue describe el caso?",
    "options": [
      "Nube híbrida",
      "Nube privada",
      "Nube pública",
      "Nube comunitaria"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Exige combinar infraestructuras de nube diferenciadas que mantienen su identidad.",
      "Se reserva al uso de una organización que puede tener varios departamentos.",
      "La infraestructura pública está abierta al uso del público general.",
      ""
    ],
    "explanation": "Se reserva a una comunidad concreta de organizaciones con necesidades compartidas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, modelos de despliegue",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q46",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un cliente SMTP quiere descartar la transacción de correo actual y empezar otra sin cerrar la conexión. ¿Qué orden debe enviar?",
    "options": [
      "NOOP",
      "RSET",
      "DATA",
      "QUIT"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Solicita una respuesta sin cambiar el estado de la transacción.",
      "",
      "Inicia la transferencia del contenido para los destinatarios aceptados.",
      "Pide terminar la sesión y cerrar el canal de transmisión."
    ],
    "explanation": "Descarta la información de la transacción en curso y devuelve la sesión al estado preparado para otro envío.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5321 (SMTP), apartado 4.1.1.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5321.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q47",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "En IMAP4rev2 se desea abrir el buzón de incidencias en modo de solo lectura incluso si hay permisos de escritura. ¿Qué orden lo garantiza?",
    "options": [
      "SELECT",
      "LIST",
      "EXAMINE",
      "STATUS"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Puede abrir el buzón con escritura si los permisos lo permiten.",
      "Enumera nombres y atributos de buzones que coinciden con un patrón.",
      "",
      "Devuelve datos del buzón sin pasar a tenerlo seleccionado."
    ],
    "explanation": "Abre el buzón seleccionado en modo de lectura e impide cambios permanentes en esa selección.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9051 (IMAP4rev2), apartado 6.3.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9051.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q48",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un contenedor tarda en preparar un índice al iniciarse. ¿Qué sonda de Kubernetes demora las comprobaciones periódicas de disponibilidad y vitalidad hasta que el arranque tiene éxito?",
    "options": [
      "livenessProbe",
      "periodSeconds",
      "readinessProbe",
      "startupProbe"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Comprueba si el contenedor necesita un reinicio cuando ya está en ejecución.",
      "Establece el intervalo de comprobación de una sonda concreta.",
      "Decide cuándo puede recibir tráfico de los servicios que lo seleccionan.",
      ""
    ],
    "explanation": "Hasta que la sonda de arranque tiene éxito no se ejecutan las otras dos sondas del contenedor.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, sondas de salud, sonda de arranque",
    "sourceUrl": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q49",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "En un mensaje MIME, ¿qué cabecera indica si una parte ha sido codificada como base64 o quoted-printable para su transporte?",
    "options": [
      "MIME-Version",
      "Content-Transfer-Encoding",
      "Content-ID",
      "Content-Type"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Declara la versión de las extensiones del formato de correo utilizadas.",
      "",
      "Identifica una parte que puede ser referenciada desde otro contenido.",
      "Describe el medio y sus parámetros, como el juego de caracteres de un texto."
    ],
    "explanation": "La cabecera identifica la transformación aplicada al cuerpo de esa parte para ajustarlo al canal de transporte.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2045 (MIME), apartado 6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2045.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q50",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un administrador quiere que el nombre de un Service de Kubernetes sea un alias DNS de un servicio externo, sin proxy de tráfico. ¿Qué tipo elige?",
    "options": [
      "ClusterIP",
      "NodePort",
      "ExternalName",
      "LoadBalancer"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Normalmente proporciona una IP virtual accesible dentro del clúster.",
      "Expone un puerto en las direcciones de los nodos.",
      "",
      "Solicita exponer el servicio mediante un equilibrador externo."
    ],
    "explanation": "El DNS devuelve un CNAME hacia el nombre externo configurado en el Service.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, servicios, tipo ExternalName",
    "sourceUrl": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q55",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "En una sesión SMTP, el servidor contesta 451 a una orden válida. ¿Qué lectura debe hacer el emisor de la primera cifra de la respuesta?",
    "options": [
      "Respuesta intermedia que pide más datos",
      "Operación terminada con éxito",
      "Fallo permanente de la orden",
      "Fallo transitorio que permite reintentar"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Las respuestas positivas intermedias empiezan por 3.",
      "El primer dígito de una confirmación positiva de finalización sería 2.",
      "Los fallos permanentes pertenecen a la familia 5yz.",
      ""
    ],
    "explanation": "Un código 4yz indica una finalización negativa por una condición considerada temporal.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5321 (SMTP), apartado 4.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5321.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q56",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un Job no indexado de Kubernetes tiene completions=8, parallelism=3 y cada pod finaliza con éxito al primer intento. ¿Qué significan esos valores para la ejecución normal?",
    "options": [
      "Ocho finalizaciones y hasta tres pods a la vez",
      "Tres finalizaciones y hasta ocho pods a la vez",
      "Tres intentos permitidos para cada uno de ocho pods",
      "Ocho grupos de tres pods cada uno"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Intercambia el objetivo de éxito y el paralelismo configurado.",
      "El control del número de reintentos corresponde a backoffLimit.",
      "El total de trabajos satisfactorios no se multiplica por el paralelismo."
    ],
    "explanation": "El objetivo total lo marca completions y parallelism fija el paralelismo deseado, que puede reducirse al final.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, trabajos, trabajos con número fijo de finalizaciones",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/controllers/job/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q57",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "En POP3 se aceptan DELE 2 y DELE 3, después RSET y, sin nuevas marcas, QUIT. Si la actualización termina bien, ¿qué mensajes de ese par se eliminan?",
    "options": [
      "Únicamente el mensaje 2",
      "Ninguno de los dos mensajes",
      "Los mensajes 2 y 3",
      "Únicamente el mensaje 3"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "RSET también quita la marca del primer mensaje señalado.",
      "",
      "Esto sucedería al pasar a actualización manteniendo ambas marcas.",
      "La última marca se revierte igual que las demás marcas pendientes."
    ],
    "explanation": "RSET deshace las marcas de borrado de la transacción antes de que QUIT solicite la actualización.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 1939 (POP3), sección 5, RSET",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1939.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T03-Q58",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Se configura un Service con selector y clusterIP: None. Tres pods con direcciones IPv4 distintas lo cumplen y están listos. ¿Qué proporciona el DNS interno para ese servicio sin IP de clúster?",
    "options": [
      "Registros A con las direcciones de los pods",
      "Un registro A con una IP virtual nueva",
      "Un registro CNAME hacia el primer nodo",
      "Registros A con las IP de los nodos"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Con el valor None se renuncia a asignar una IP virtual al servicio.",
      "El selector permite identificar los pods, sin elegir un nodo como alias.",
      "Los extremos registrados en este caso son las direcciones propias de los pods."
    ],
    "explanation": "El DNS publica los extremos listos directamente para un servicio headless con selector.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, servicios, servicios sin IP de clúster",
    "sourceUrl": "https://kubernetes.io/docs/concepts/services-networking/service/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q43",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Los puestos de una LAN deben recibir por DHCPv4 una lista de servidores DNS. ¿Qué opción contiene esa lista?",
    "options": [
      "Opción 6",
      "Opción 1",
      "Opción 3",
      "Opción 15"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La primera opción comunica la máscara de subred del cliente.",
      "Entrega la lista de enrutadores disponibles en la subred.",
      "Comunica el nombre de dominio que puede usar el cliente al resolver nombres."
    ],
    "explanation": "La opción 6 proporciona direcciones IPv4 de servidores del sistema de nombres de dominio.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2132 (Opciones de DHCP y BOOTP), apartado 3.8",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2132.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q44",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "¿Qué operación SNMP solicita modificar el valor de una variable gestionada para la que se dispone de permiso de escritura?",
    "options": [
      "GetRequest",
      "GetBulkRequest",
      "GetNextRequest",
      "SetRequest"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Solicita leer el valor de una instancia identificada.",
      "Recupera varias instancias en una misma operación de lectura.",
      "Pide la instancia siguiente en el orden lexicográfico de los objetos.",
      ""
    ],
    "explanation": "La operación SetRequest pide asignar valores a las variables indicadas en la petición.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 3416 (Operaciones de SNMP), apartado 4.2.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3416.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q45",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "En un directorio LDAP, ¿qué nombre corto de atributo corresponde a commonName?",
    "options": [
      "sn",
      "ou",
      "dc",
      "cn"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se utiliza para indicar el apellido de una persona.",
      "Designa el nombre de una unidad organizativa.",
      "Representa un componente de un nombre de dominio.",
      ""
    ],
    "explanation": "El atributo cn representa el nombre común de la entrada del directorio.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4519 (Esquema LDAP de aplicaciones de usuario), apartado 2.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4519.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q46",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Un colector de contabilidad RADIUS debe relacionar el registro de inicio y el de fin de la misma sesión de un usuario. ¿Qué atributo comparte ese par de registros?",
    "options": [
      "Acct-Session-Time",
      "Acct-Session-Id",
      "Acct-Terminate-Cause",
      "Acct-Status-Type"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Indica cuántos segundos duró la sesión que se está contabilizando.",
      "",
      "Informa del motivo por el que se terminó la conexión.",
      "Distingue eventos como Start y Stop y cambia entre los dos registros."
    ],
    "explanation": "El identificador de sesión se mantiene en los registros de inicio y fin correspondientes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2866 (Contabilidad RADIUS), apartado 5.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2866.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q47",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Se configura un filtro de syslog para aceptar mensajes de gravedad Warning y más urgentes. ¿Qué intervalo numérico de severidad debe conservar?",
    "options": [
      "De 4 a 7",
      "De 0 a 3",
      "De 0 a 4",
      "De 1 a 5"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Incluye avisos de menor urgencia y excluye errores críticos.",
      "Deja fuera precisamente los mensajes con nivel Warning.",
      "",
      "Pierde el nivel de emergencia e incluye el de aviso Notice."
    ],
    "explanation": "Warning tiene valor 4 y los niveles más urgentes reciben números menores hasta Emergency, de valor 0.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5424 (Syslog), apartado 6.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5424.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q48",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Se renombra la entrada de una impresora LDAP cambiando su nombre distinguido relativo dentro del mismo contenedor. ¿Qué operación se utiliza?",
    "options": [
      "Compare",
      "Modify DN",
      "Modify",
      "Search"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Contrasta un valor propuesto con los existentes en un atributo.",
      "",
      "Cambia atributos de la entrada, pero el cambio de su nombre relativo requiere otra operación.",
      "Localiza las entradas que satisfacen el filtro solicitado."
    ],
    "explanation": "Modify DN modifica el nombre relativo y también admite indicar un nuevo superior si se mueve la entrada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4511 (LDAP), apartado 4.9",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4511.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q49",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Un cliente DHCPv4 detecta que la dirección que acaba de recibir en un DHCPACK ya está en uso. ¿Qué mensaje envía al servidor para comunicar el conflicto?",
    "options": [
      "DHCPDECLINE",
      "DHCPINFORM",
      "DHCPRELEASE",
      "DHCPNAK"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Solicita parámetros adicionales cuando el cliente ya dispone de dirección.",
      "Devuelve una dirección que el cliente deja de necesitar.",
      "Es una respuesta del servidor que rechaza una petición de configuración."
    ],
    "explanation": "El rechazo informa de que la dirección concedida parece estar ocupada en la red local.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2131 (DHCP), apartado 4.4.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q50",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Un agente SNMP devuelve 72 000 en sysUpTime. ¿Cuánto tiempo representa desde la última reinicialización de la parte de gestión de red?",
    "options": [
      "72 segundos",
      "12 minutos",
      "20 horas",
      "120 minutos"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Esa conversión trata los ticks como milisegundos.",
      "",
      "Resulta de tratar las 72 000 unidades como segundos completos.",
      "Correspondería a décimas de segundo en vez de centésimas."
    ],
    "explanation": "Los TimeTicks son centésimas de segundo. Al dividir por 100 y después por 60 se obtienen 12 minutos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 3418 (MIB de SNMP), objeto sysUpTime",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3418.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q55",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Se necesita representar por SNMP el ancho de banda nominal de una interfaz de 10 Gbit/s sin superar el rango de ifSpeed. ¿Qué valor corresponde a ifHighSpeed?",
    "options": [
      "10",
      "10 000 000",
      "10 000",
      "1 250"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese número usaría directamente unidades de gigabits por segundo.",
      "La cifra corresponde a miles de bits por segundo en vez de millones.",
      "",
      "El resultado expresaría megabytes por segundo y cambiaría la unidad del objeto."
    ],
    "explanation": "ifHighSpeed expresa la tasa en millones de bits por segundo. Diez gigabits equivalen a diez mil megabits.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2863 (MIB de interfaces), definición de ifHighSpeed",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2863.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q56",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Al calcular una tasa con dos lecturas SNMP, cambia ifCounterDiscontinuityTime entre las muestras de la misma interfaz. ¿Cómo debe tratarse ese intervalo?",
    "options": [
      "Sumar una vuelta entera del contador",
      "Tomar el segundo contador como incremento",
      "Descartar la diferencia entre las dos lecturas",
      "Multiplicar la diferencia por dos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Un reinicio de la cuenta difiere del desbordamiento periódico del registro.",
      "Se desconoce el tráfico acumulado antes de la discontinuidad dentro del intervalo.",
      "",
      "Un factor constante no permite reconstruir el valor que se perdió."
    ],
    "explanation": "Se ha registrado una discontinuidad. Restar los contadores de ambos extremos produciría una tasa sin base común.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2863 (MIB de interfaces), discontinuidades de contadores",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2863.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q57",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "En la representación textual de un DN de LDAP, el valor de cn contiene una coma literal entre «Ríos» y «Ana». ¿Cómo se escribe ese componente usando el escape de un carácter?",
    "options": [
      "cn=Ríos\\, Ana",
      "cn=Ríos%2C Ana",
      "cn=Ríos\\20 Ana",
      "cn=Ríos\\2B Ana"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El escape porcentual de las URL no representa la coma en la sintaxis de un DN.",
      "El escape hexadecimal 20 introduce un espacio y omite la coma.",
      "El código hexadecimal 2B representa un signo más en vez de una coma."
    ],
    "explanation": "La barra inversa protege la coma para que forme parte del valor del nombre común.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4514 (Nombres distinguidos LDAP), apartado 2.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4514.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T04-Q58",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "En un mensaje DHCPv4 los cuatro octetos de la opción 51 son 00 00 0E 10 en hexadecimal y en orden de red. ¿Qué duración de la concesión se anuncia?",
    "options": [
      "Catorce minutos",
      "Sesenta horas",
      "Dieciséis segundos",
      "Una hora"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Interpreta el tercer octeto como minutos e ignora el último.",
      "Confunde los 3 600 segundos de la opción con minutos.",
      "Solo se ha considerado el octeto menos significativo.",
      ""
    ],
    "explanation": "El valor 0E10 equivale a 14 × 256 + 16 = 3 600 segundos, es decir, una hora.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2132 (Opciones de DHCP y BOOTP), apartado 9.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2132.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q43",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un empleado deja su puesto unos minutos y quiere conservar los programas abiertos sin que otra persona pueda utilizarlos. ¿Qué control aplica?",
    "options": [
      "Apagado del monitor",
      "Cierre de la sesión",
      "Activación de auditoría",
      "Bloqueo de la sesión"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Oculta la imagen pero permite recuperar el escritorio sin identificación.",
      "Termina la sesión de trabajo en vez de protegerla temporalmente.",
      "Registra actividad, pero no impide usar el escritorio desatendido.",
      ""
    ],
    "explanation": "Se bloquea el acceso hasta que el usuario vuelve a autenticarse y se conserva la sesión abierta.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AC-11",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q44",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "¿Qué actuación busca que los datos almacenados en un soporte dejen de ser recuperables antes de entregarlo fuera de la organización?",
    "options": [
      "Inventario del soporte",
      "Saneamiento del soporte",
      "Precintado del soporte",
      "Etiquetado del soporte"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Conserva una relación del equipo y su ubicación en la organización.",
      "",
      "Permite advertir manipulaciones durante el transporte o la custodia.",
      "Informa sobre el contenido o las condiciones de manejo del medio."
    ],
    "explanation": "Se elige una técnica de saneamiento acorde a la sensibilidad de los datos y al tipo de medio.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control MP-6",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q45",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "En un certificado X.509, ¿qué identificador asigna la autoridad de certificación y debe ser único entre los certificados emitidos por esa misma autoridad?",
    "options": [
      "Número de serie",
      "Inicio de validez",
      "Algoritmo de firma",
      "Nombre del sujeto"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La autoridad puede fijar el mismo instante inicial para varios certificados.",
      "Distintos certificados pueden estar firmados con el mismo algoritmo.",
      "Un mismo sujeto puede recibir varios certificados de la entidad."
    ],
    "explanation": "La combinación del emisor y el número de serie identifica de forma única el certificado emitido.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5280 (Certificados X.509 y listas de revocación), apartado 4.1.2.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5280.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q46",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Una empresa presta mantenimiento remoto al CPD. ¿Qué actuación al acabar una intervención permite cumplir la terminación de comunicaciones exigida por MA-4?",
    "options": [
      "Retirar el acceso directo al programa",
      "Cerrar la incidencia en el gestor",
      "Minimizar la ventana de asistencia",
      "Cerrar la sesión remota y sus conexiones"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Quitar un icono de inicio mantiene las conexiones ya establecidas.",
      "El cambio administrativo de estado no corta por sí mismo la conexión de soporte.",
      "Dejar de ver el escritorio mantiene abierta la sesión remota.",
      ""
    ],
    "explanation": "El control exige finalizar las sesiones y conexiones de red usadas para el mantenimiento no local al terminarlo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control MA-4",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q47",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un centro mantiene luminarias autónomas que se activan al fallar la alimentación normal. ¿Qué zonas identifica expresamente PE-12 para el alumbrado de emergencia?",
    "options": [
      "Bandejas y paneles de cableado",
      "Racks y consolas de operación",
      "Cuadros y canales de distribución",
      "Salidas y vías de evacuación"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La iluminación del tendido facilita mantenimiento, sin cubrir por sí sola el recorrido de salida.",
      "Alumbrar los equipos no garantiza la evacuación por las rutas previstas.",
      "Los puntos de distribución eléctrica difieren de las rutas de evacuación.",
      ""
    ],
    "explanation": "La iluminación automática debe cubrir las salidas y los recorridos destinados a evacuar las instalaciones.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control PE-12",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q48",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un organismo publica las vías de comunicación de incidencias de seguridad en un fichero security.txt. ¿Qué campo indica cuándo debe considerarse obsoleta esa información?",
    "options": [
      "Contact",
      "Canonical",
      "Expires",
      "Policy"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Indica un medio para comunicar problemas de seguridad.",
      "Expresa la ubicación canónica del propio fichero de contacto.",
      "",
      "Remite a la política de comunicación de vulnerabilidades de la entidad."
    ],
    "explanation": "El campo fija el instante a partir del cual los contenidos del fichero se consideran caducados.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9116 (security.txt), apartado 2.5.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9116.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q49",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Una oficina quiere reconstruir la evolución de cada incidente desde la notificación hasta el cierre. ¿Qué acción corresponde al seguimiento de incidentes de IR-5?",
    "options": [
      "Comprobar el inventario de repuestos del CPD",
      "Publicar el inventario de activos de cada servicio",
      "Registrar el estado y las actuaciones de cada caso",
      "Renovar cada trimestre el plan de formación"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La disponibilidad de recambios sirve para recuperar equipos pero no aporta el historial del caso.",
      "El inventario ayuda a localizar equipos, pero no recoge la evolución del incidente.",
      "",
      "La formación prepara al personal para responder, sin documentar cada intervención."
    ],
    "explanation": "El seguimiento y la documentación conservan el estado de cada incidente y los datos relevantes para tratarlo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control IR-5",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q50",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Al revisar el acceso de personas externas al CPD se exige poder averiguar quién entró, cuándo salió y a quién visitó. ¿Qué documento aporta esa trazabilidad?",
    "options": [
      "Registro de visitas a la instalación",
      "Parte de mantenimiento del control de acceso",
      "Plano de zonas de acceso restringido",
      "Relación de empleados con tarjeta activa"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Acredita intervenciones en el dispositivo y no las visitas realizadas.",
      "Describe áreas físicas pero carece de datos sobre cada entrada.",
      "La lista de personas autorizadas no documenta qué visitantes entraron."
    ],
    "explanation": "Los datos de entrada y salida e identificación del visitante y su contacto interno permiten revisar la visita.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control PE-8",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q55",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un equipo aplica el CSF 2.0 y prepara un inventario del hardware que gestiona. ¿A qué función pertenece la categoría Asset Management?",
    "options": [
      "Identificar",
      "Responder",
      "Detectar",
      "Proteger"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Organiza la gestión y mitigación de los incidentes detectados.",
      "Comprende la supervisión y el análisis de eventos potencialmente adversos.",
      "Abarca medidas para reducir el riesgo, como controlar accesos y formar al personal."
    ],
    "explanation": "ID.AM forma parte de Identificar y permite conocer los activos que la organización debe proteger.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST CSF 2.0, marco de ciberseguridad, función Identify, categoría ID.AM",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q56",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un certificado incluye simultáneamente keyUsage y extendedKeyUsage. Según RFC 5280, ¿qué condición debe cumplir un uso propuesto respecto de las dos extensiones?",
    "options": [
      "Dar prioridad a la marcada como crítica",
      "Ser compatible con ambas extensiones",
      "Bastar con que lo permita extendedKeyUsage",
      "Bastar con que lo permita keyUsage"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La criticidad no resuelve incompatibilidades entre las dos restricciones conocidas.",
      "",
      "La finalidad autorizada no suprime las limitaciones básicas de uso de la clave.",
      "Se omitirían las restricciones adicionales sobre la finalidad del certificado."
    ],
    "explanation": "Las dos restricciones se procesan de forma independiente y el uso tiene que resultar admisible en las dos.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5280 (Certificados X.509 y listas de revocación), apartado 4.2.1.12",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5280.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q57",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "El emplazamiento alternativo de procesamiento está en otro edificio pero comparte con el principal una llanura de inundación. ¿Qué requisito de continuidad conviene reconsiderar según CP-7(1)?",
    "options": [
      "La sincronización de los relojes de los centros",
      "La separación ante amenazas comunes",
      "La similitud del mobiliario de operación",
      "La numeración de los puestos de soporte"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Tener una hora común ayuda a correlacionar registros y no protege los edificios de una inundación.",
      "",
      "Las características del mobiliario no reducen el riesgo territorial compartido.",
      "Identificar puestos no evita una interrupción física simultánea de los centros."
    ],
    "explanation": "La distancia y la ubicación deben reducir la exposición de ambos emplazamientos a las mismas amenazas.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control CP-7(1)",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T05-Q58",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "En la extensión keyUsage de X.509, ¿qué bit adicional tiene que estar activado para que encipherOnly tenga un significado definido por el RFC?",
    "options": [
      "digitalSignature",
      "keyEncipherment",
      "keyAgreement",
      "dataEncipherment"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se refiere a verificar firmas sobre datos distintos de certificados y listas de revocación.",
      "El transporte cifrado de claves es un uso distinto del acuerdo de claves.",
      "",
      "Se aplica al cifrado directo de datos de usuario con la clave pública."
    ],
    "explanation": "El perfil define encipherOnly como limitación de una clave usada para acuerdo de claves y requiere keyAgreement.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5280 (Certificados X.509 y listas de revocación), apartado 4.2.1.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5280.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q43",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "¿Qué denominación de la UIT corresponde a la generación móvil 5G?",
    "options": [
      "IMT-2020",
      "IEEE 802.11ax",
      "IMT-2000",
      "IMT-Advanced"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esta especificación corresponde a redes locales inalámbricas de alta eficiencia.",
      "La UIT emplea esta denominación para la tercera generación móvil.",
      "Esta familia se asocia a la cuarta generación móvil."
    ],
    "explanation": "La familia de especificaciones IMT-2020 corresponde a las comunicaciones móviles de quinta generación.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "UIT-R, preguntas sobre IMT y sus generaciones, preguntas sobre las generaciones móviles",
    "sourceUrl": "https://www.itu.int/en/ITU-R/Documents/ITU-R-FAQ-IMT-v22.02.22.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q44",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En una WLAN 802.11ax se quiere que sensores con batería acuerden periodos de actividad y reduzcan el tiempo que permanecen despiertos. ¿Qué función sirve para ello?",
    "options": [
      "OFDMA",
      "Target Wake Time",
      "MU-MIMO",
      "1024-QAM"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Reparte recursos de frecuencia entre los usuarios programados.",
      "",
      "Combina transmisiones a varios usuarios mediante flujos espaciales.",
      "Define una modulación con 1 024 símbolos posibles."
    ],
    "explanation": "TWT permite planificar cuándo debe despertar una estación para comunicarse y ahorrar energía.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9913, redes IEEE 802.11ax, apartado 4.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9913.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q45",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "¿En qué enmienda IEEE se basa la denominación comercial Wi-Fi 6?",
    "options": [
      "802.11ac",
      "802.11be",
      "802.11ax",
      "802.11n"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Esta enmienda sirve de base a la generación conocida como Wi-Fi 5.",
      "La enmienda de rendimiento extremadamente alto corresponde a Wi-Fi 7.",
      "",
      "Es una enmienda anterior asociada a la denominación Wi-Fi 4."
    ],
    "explanation": "Wi-Fi 6 designa la generación de redes inalámbricas de alta eficiencia basada en 802.11ax.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9913, redes IEEE 802.11ax, apartado 4.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9913.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q46",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En 802.11be, ¿qué anchura de canal permite duplicar los 160 MHz de 802.11ax cuando el espectro y la regulación lo admiten?",
    "options": [
      "640 MHz",
      "320 MHz",
      "80 MHz",
      "160 MHz"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Cuadruplicaría el valor de partida y supera la anchura indicada para 802.11be.",
      "",
      "Es la mitad de la anchura de referencia propuesta.",
      "Ya era la anchura máxima indicada para 802.11ax."
    ],
    "explanation": "La ampliación a 320 MHz es una de las características de rendimiento de 802.11be.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9913, redes IEEE 802.11ax, apartado 4.3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9913.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q47",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Durante un ensayo de laboratorio entran 50 000 tramas en un equipo y salen correctamente 49 875. ¿Cuál es la tasa de pérdida de tramas?",
    "options": [
      "0,025 %",
      "99,75 %",
      "0,25 %",
      "2,5 %"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Esa tasa implica una décima parte de la pérdida medida.",
      "El porcentaje calculado así es el de tramas recibidas.",
      "",
      "Correspondería a perder 1 250 de las tramas enviadas."
    ],
    "explanation": "Se pierden 125 tramas de 50 000. La fracción 0,0025 equivale al 0,25 %.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2544 (Medidas de rendimiento en dispositivos de red), apartado 26.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2544.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q48",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En redes IEEE 802.15.4, ¿qué dos mecanismos combina TSCH para organizar las transmisiones de sensores?",
    "options": [
      "Bandas ópticas y ranuras de tiempo",
      "Saltos de canal y circuitos dedicados",
      "Frecuencia fija y acceso aleatorio puro",
      "Ranuras de tiempo y saltos de canal"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "En esta técnica de radio no interviene una rejilla de frecuencias ópticas.",
      "Los nodos se coordinan por intervalos sin establecer circuitos de extremo a extremo.",
      "El salto programado de canal contradice el uso de una única frecuencia fija.",
      ""
    ],
    "explanation": "TSCH planifica la actividad por intervalos de tiempo y cambia de canal siguiendo una secuencia acordada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9913, redes IEEE 802.11ax, apartado 5, TSCH",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9913.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q49",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Una estación Wi-Fi clasifica una transferencia en la categoría de acceso de tráfico de fondo. ¿Qué abreviatura corresponde a esa categoría?",
    "options": [
      "AC_VO",
      "AC_VI",
      "AC_BK",
      "AC_BE"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "VO corresponde al tratamiento de voz en la WLAN.",
      "VI designa la categoría de vídeo de la red inalámbrica.",
      "",
      "BE representa el tratamiento ordinario de mejor esfuerzo."
    ],
    "explanation": "BK identifica Background, previsto para tráfico de fondo de baja prioridad.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8325 (Mapeo de Diffserv a IEEE 802.11), categorías de acceso IEEE 802.11",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8325.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q50",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Se inyectan ráfagas con la separación mínima entre tramas para hallar la más larga que un equipo reenvía sin pérdidas. ¿Qué prueba de RFC 2544 se realiza?",
    "options": [
      "Reinicio del dispositivo",
      "Tramas consecutivas o back-to-back",
      "Latencia de reenvío",
      "Recuperación tras sobrecarga"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Mide el periodo de interrupción asociado a reiniciar el equipo.",
      "",
      "Cuantifica el tiempo que tarda el equipo en remitir una trama.",
      "Evalúa el tiempo necesario para recuperarse cuando cesa una carga excesiva."
    ],
    "explanation": "La medida busca el número de tramas de la ráfaga máxima que se puede reenviar sin perder ninguna.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2544 (Medidas de rendimiento en dispositivos de red), apartado 26.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2544.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q55",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "¿Cuántos bits de información puede representar cada símbolo de una constelación 1024-QAM antes de aplicar la redundancia de la codificación de canal?",
    "options": [
      "10 bits",
      "12 bits",
      "9 bits",
      "8 bits"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Con doce bits se podrían distinguir 4 096 símbolos.",
      "Nueve bits proporcionan 512 combinaciones distintas.",
      "Ocho bits distinguirían 256 puntos de la constelación."
    ],
    "explanation": "Diez bits permiten seleccionar uno de los 1 024 símbolos posibles porque 2 elevado a 10 es 1 024.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9913, redes IEEE 802.11ax, apartado 4.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9913.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q56",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En una rejilla DWDM con separación de 50 GHz, un canal está dos pasos por encima de la frecuencia de referencia de 193,1 THz. ¿Cuál es su frecuencia central?",
    "options": [
      "193,0 THz",
      "193,11 THz",
      "193,15 THz",
      "193,2 THz"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Resta los dos intervalos en lugar de avanzar hacia frecuencias mayores.",
      "Añade 10 GHz al confundir la equivalencia entre gigahercios y terahercios.",
      "Añade un único intervalo de 50 GHz al canal de referencia.",
      ""
    ],
    "explanation": "Dos intervalos de 50 GHz aportan 100 GHz, equivalentes a 0,1 THz sobre la referencia.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "UIT-T G.694.1, rejilla de frecuencias para DWDM, rejilla de frecuencias",
    "sourceUrl": "https://www.itu.int/ITU-T/recommendations/rec.aspx?id=14498",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q57",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En un ensayo según RFC 7680, el umbral de pérdida unidireccional es de 100 ms. De cinco paquetes válidos se reciben cuatro con retardos de 40, 65, 98 y 132 ms. El quinto no llega. ¿Qué proporción se clasifica como perdida?",
    "options": [
      "40 %",
      "25 %",
      "60 %",
      "20 %"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Toma como base los cuatro recibidos y descarta el paquete ausente.",
      "Tres de cinco paquetes sí llegaron dentro del tiempo establecido.",
      "Contabiliza solo el paquete ausente y omite el que llegó demasiado tarde."
    ],
    "explanation": "Se cuentan el paquete que supera el plazo y el que no llega. Dos de cinco suponen el 40 %.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 7680 (Pérdida unidireccional de paquetes IP), apartados 2.4 y 2.8.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7680.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T06-Q58",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En el mismo intervalo, el enlace A ofrece 200 Mbit/s ocupados al 80 % y el B ofrece 100 Mbit/s ocupados al 30 %. ¿Qué enlace limita la capacidad libre de la ruta A-B y con qué valor?",
    "options": [
      "A con 160 Mbit/s",
      "B con 70 Mbit/s",
      "B con 30 Mbit/s",
      "A con 40 Mbit/s"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El enlace A usa esa tasa y conserva solo la fracción restante.",
      "Ese es el margen de B, pero A dispone de menos capacidad libre.",
      "Treinta corresponde al tráfico ya cursado por B.",
      ""
    ],
    "explanation": "En A queda el 20 % de 200 y en B el 70 % de 100. El mínimo entre 40 y 70 es 40.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 5136 (Capacidad de redes), apartados 2.3.5 a 2.3.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5136.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q43",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "¿Qué indicador de la cabecera TCP señala que se debe restablecer la conexión (reset)?",
    "options": [
      "RST",
      "URG",
      "SYN",
      "FIN"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "URG da validez al campo de puntero urgente.",
      "SYN permite sincronizar números de secuencia.",
      "FIN señala el fin de los datos del emisor."
    ],
    "explanation": "RST indica al otro extremo que se reinicia la conexión.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9293 (TCP), apartado 3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q44",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "¿Cuál es el tamaño de la cabecera fija IPv6 sin cabeceras de extensión?",
    "options": [
      "16 octetos",
      "20 octetos",
      "40 octetos",
      "60 octetos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Una sola dirección IPv6 ocupa dieciséis octetos.",
      "Veinte es la longitud mínima de una cabecera IPv4.",
      "",
      "Esta cifra coincide con el máximo tamaño de cabecera IPv4 con opciones."
    ],
    "explanation": "La cabecera básica de IPv6 contiene 320 bits en campos de longitud fija.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8200 (IPv6), apartado 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8200.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q45",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En ICMP para IPv4, ¿qué tipo de mensaje identifica una respuesta Echo Reply?",
    "options": [
      "Tipo 3",
      "Tipo 0",
      "Tipo 11",
      "Tipo 8"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El tipo tres corresponde a destino inalcanzable.",
      "",
      "El once señala que se ha excedido el tiempo permitido.",
      "El ocho identifica la solicitud de eco que origina la respuesta."
    ],
    "explanation": "El tipo cero identifica la respuesta a una solicitud de eco en ICMPv4.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 792 (ICMP), mensaje Echo or Echo Reply",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc792.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q46",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Una aplicación usa UDP sobre IPv4 y omite el puerto de origen opcional al no esperar respuesta. ¿Qué valor especifica RFC 768 para ese campo en ese caso?",
    "options": [
      "255",
      "1",
      "65535",
      "0"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Poner a uno los ocho bits bajos carece de ese significado en UDP.",
      "El valor uno identifica un puerto concreto y no expresa la ausencia de puerto de origen.",
      "El valor máximo de dieciséis bits no es el marcador de puerto de origen sin usar.",
      ""
    ],
    "explanation": "El campo sigue presente en la cabecera y se rellena con ceros cuando no se utiliza.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 768 (UDP), campo Source Port",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc768.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q47",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En IPv4, ¿qué campo permite asociar los fragmentos de un mismo datagrama cuando ya coinciden origen, destino y protocolo?",
    "options": [
      "Time to Live",
      "Header Checksum",
      "Fragment Offset",
      "Identification"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Acota el recorrido del datagrama y puede variar durante el tránsito.",
      "Permite verificar la cabecera individual de cada fragmento.",
      "Expresa la posición del fragmento dentro de la carga original.",
      ""
    ],
    "explanation": "El emisor asigna un identificador común que se utiliza al reunir los fragmentos de ese datagrama.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 791 (IPv4), apartado 3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc791.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q48",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "¿Qué prefijo de direcciones IPv6 corresponde a multidifusión?",
    "options": [
      "2000::/3",
      "fe80::/10",
      "ff00::/8",
      "fc00::/7"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Es espacio destinado a direcciones unicast globales.",
      "Identifica direcciones unicast de ámbito local al enlace.",
      "",
      "Está reservado para direcciones locales únicas."
    ],
    "explanation": "Los ocho bits iniciales de una dirección multicast IPv6 tienen valor uno.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4291 (Arquitectura de direcciones IPv6), apartado 2.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4291.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q49",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En OSPFv2, ¿qué identificador de área se reserva para la red troncal que conecta las demás áreas?",
    "options": [
      "0.0.0.0",
      "224.0.0.5",
      "0.0.0.1",
      "224.0.0.6"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Es la dirección de multidifusión AllSPFRouters.",
      "El identificador uno puede designar un área distinta de la troncal.",
      "Es la dirección de multidifusión AllDRouters."
    ],
    "explanation": "El área cero constituye el backbone de OSPF y distribuye información de encaminamiento entre áreas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2328 (OSPFv2), apartado 3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2328.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q50",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Antes de asignar una dirección IPv6 tentativa, el equipo ejecuta DAD. ¿Qué pretende comprobar con este procedimiento?",
    "options": [
      "Que el enrutador conozca una ruta por defecto",
      "Que el nombre del equipo esté inscrito en DNS",
      "Que otro nodo del enlace no use esa dirección",
      "Que exista conectividad con un destino remoto"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El anuncio de enrutadores cubre el descubrimiento de las salidas del enlace.",
      "La inscripción del nombre es independiente de la prueba de unicidad local.",
      "",
      "La detección se limita al enlace y no prueba rutas de extremo a extremo."
    ],
    "explanation": "La detección de direcciones duplicadas verifica la unicidad en el enlace antes de completar la asignación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4862 (Autoconfiguración IPv6), apartado 5.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4862.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q55",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En TCP, un SYN inicial lleva el número de secuencia 7 500 y no transporta datos. ¿Qué número de acuse se espera de quien recibe el SYN?",
    "options": [
      "7 500",
      "7 520",
      "7 502",
      "7 501"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La respuesta repetiría el número inicial sin contabilizar el SYN.",
      "El tamaño de la cabecera TCP no se suma al número de secuencia.",
      "Se han contado dos posiciones para una única señal de sincronización.",
      ""
    ],
    "explanation": "SYN ocupa una posición en el espacio de secuencia. El siguiente octeto esperado queda en 7 501.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9293 (TCP), apartado 3.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q56",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Se construye un paquete IPv6 con opciones salto a salto, encaminamiento y fragmentación antes de la carga UDP. ¿Qué secuencia de cabeceras recomienda RFC 8200 tras la cabecera básica?",
    "options": [
      "Salto a salto, encaminamiento, fragmentación",
      "Fragmentación, encaminamiento, salto a salto",
      "Encaminamiento, salto a salto, fragmentación",
      "Salto a salto, fragmentación, encaminamiento"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Las opciones salto a salto quedan al final y la fragmentación precede al encaminamiento.",
      "Las opciones salto a salto deben ir inmediatamente después de la cabecera básica.",
      "El orden propuesto adelanta la fragmentación respecto de la cabecera de encaminamiento."
    ],
    "explanation": "La cabecera de opciones salto a salto sigue a la cabecera básica y la de encaminamiento precede a la de fragmentación en el orden recomendado.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8200 (IPv6), apartado 4.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8200.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q57",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Un encaminador tiene rutas activas 192.0.2.0/24 por A, 192.0.2.64/26 por B y 192.0.2.96/27 por C, además de la ruta por defecto D. ¿Qué salida elige para 192.0.2.93 por coincidencia de prefijo más largo?",
    "options": [
      "Salida A",
      "Salida B",
      "Salida D",
      "Salida C"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El prefijo de 24 bits coincide, pero existe una coincidencia más específica.",
      "",
      "La ruta por defecto se aplica si falta una coincidencia más específica.",
      "El prefijo de 27 bits comienza en 96 y excluye la dirección 93."
    ],
    "explanation": "El destino pertenece al intervalo 64 a 127 de la /26 y queda por debajo del inicio de la /27.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4632 (CIDR), apartado 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4632.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T07-Q58",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En una conexión TCP el siguiente octeto que se espera es el 3 000. Llegan los octetos 3 000 a 3 199 y después los 3 400 a 3 499, sin señales SYN ni FIN. ¿Qué ACK acumulativo corresponde tras ambas recepciones?",
    "options": [
      "3 400",
      "3 200",
      "3 199",
      "3 500"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Salta doscientos octetos cuyo contenido todavía no se ha recibido.",
      "",
      "Señala el último octeto contiguo recibido, no el siguiente que falta.",
      "Supondría dar por recibido el intervalo ausente al confirmar el segundo segmento."
    ],
    "explanation": "Faltan datos desde el octeto 3 200. El acuse acumulativo queda en el primer octeto todavía pendiente.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9293 (TCP), apartado 3.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q43",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "En DNS inverso, ¿qué tipo de registro asocia el nombre construido a partir de una dirección IP con el nombre de dominio de un equipo?",
    "options": [
      "PTR",
      "MX",
      "SOA",
      "NS"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El registro MX identifica un intercambiador de correo y su preferencia.",
      "El registro SOA aporta información administrativa sobre la zona.",
      "El registro NS indica qué servidor tiene autoridad sobre una zona."
    ],
    "explanation": "El dato del registro PTR apunta al nombre de dominio que corresponde a la consulta inversa.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 1035 (Mensajes DNS), apartado 3.3.12",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1035.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q44",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Una petición HTTP se ha cumplido correctamente y el servidor quiere indicar que no envía contenido adicional ni pide reiniciar la vista. ¿Qué código define esa semántica?",
    "options": [
      "206 Partial Content",
      "205 Reset Content",
      "204 No Content",
      "202 Accepted"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Representa el envío de uno o varios rangos del contenido solicitado.",
      "Solicita que el cliente reinicie la vista desde la que envió la petición.",
      "",
      "La solicitud se ha aceptado pero aún puede estar pendiente de procesamiento."
    ],
    "explanation": "El estado 204 comunica el éxito sin aportar contenido adicional en la respuesta.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.3.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q45",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "En un establecimiento inicial de TLS 1.3, ¿qué mensaje envía primero el cliente para ofrecer sus parámetros de negociación?",
    "options": [
      "Finished",
      "ServerHello",
      "CertificateRequest",
      "ClientHello"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Este mensaje confirma la integridad de la negociación previa.",
      "El servidor emite este mensaje para comunicar los parámetros seleccionados.",
      "Se utiliza para solicitar la autenticación del cliente mediante certificado.",
      ""
    ],
    "explanation": "El cliente comienza presentando en ClientHello las opciones y extensiones admitidas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8446 (TLS 1.3), apartado 4.1.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8446.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q46",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Durante un mantenimiento, el servidor devuelve 503 y desea indicar cuánto debe esperar el cliente antes de otro intento. ¿Qué campo de respuesta emplea?",
    "options": [
      "Retry-After",
      "Last-Modified",
      "Age",
      "Allow"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Señala cuándo se modificó por última vez la representación seleccionada.",
      "Informa de la antigüedad estimada de una respuesta en caché.",
      "Enumera métodos que admite el recurso solicitado."
    ],
    "explanation": "Se admite una fecha HTTP o un número de segundos que señala la espera recomendada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 10.2.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q47",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "En una respuesta DNS se activa el bit TC. ¿Qué circunstancia comunica al cliente?",
    "options": [
      "El servidor permite consultas recursivas",
      "El mensaje se ha truncado",
      "El cliente desea resolución recursiva",
      "La respuesta procede de una fuente autoritativa"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La disponibilidad de recursión se comunica mediante RA.",
      "",
      "La petición de recursión se expresa mediante el bit RD.",
      "Esa condición se señala mediante el indicador AA."
    ],
    "explanation": "TC informa de que el mensaje excedía la longitud autorizada por el canal de transmisión y se ha recortado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 1035 (Mensajes DNS), apartado 4.1.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1035.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q48",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Se quiere permitir que el navegador guarde una respuesta personal y evitar que la almacene una caché compartida. ¿Qué directiva de respuesta Cache-Control sin argumentos se ajusta al caso?",
    "options": [
      "no-cache",
      "private",
      "public",
      "no-transform"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Exige validar la respuesta antes de reutilizarla sin prohibir que una caché compartida la guarde.",
      "",
      "Permite el almacenamiento compartido en casos que de otro modo quedarían restringidos.",
      "Impide determinadas modificaciones del contenido, sin distinguir entre cachés."
    ],
    "explanation": "La directiva private permite el almacenamiento privado conforme al resto de reglas e impide el compartido.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9111 (Caché HTTP), apartado 5.2.2.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q49",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Se sirve HSTS desde ejemplo.test. ¿Qué directiva opcional extiende la política aprendida a los nombres situados bajo ese dominio?",
    "options": [
      "same-origin",
      "max-age",
      "must-revalidate",
      "includeSubDomains"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es un valor empleado en políticas de origen, ajeno a la extensión de HSTS.",
      "Indica el tiempo durante el que permanece vigente la política.",
      "Es una directiva de caché para la reutilización de respuestas caducadas.",
      ""
    ],
    "explanation": "Al recibir esa directiva en una conexión segura, el agente aplica la política también a los subdominios.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 6797 (HSTS), apartado 6.1.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc6797.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q50",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "¿Qué campo de una respuesta HTTP contiene una etiqueta opaca para distinguir versiones de la representación elegida y hacer peticiones condicionales?",
    "options": [
      "ETag",
      "Content-Type",
      "Location",
      "Content-Encoding"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Describe el tipo de medio de los datos de la representación.",
      "Aporta la referencia a otra URI relacionada con la respuesta.",
      "Indica las codificaciones de contenido aplicadas a los datos."
    ],
    "explanation": "La etiqueta de entidad es un validador que el cliente puede devolver en condiciones como If-None-Match.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 8.8.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q55",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "En la URI https://archivo.example:8443/lista?curso=2, ¿qué parte completa forma el componente de autoridad?",
    "options": [
      "archivo.example",
      "archivo.example:8443/lista",
      "archivo.example:8443",
      "https://archivo.example"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Corresponde al host y deja fuera el puerto expresamente indicado.",
      "Incluye la ruta que empieza después de la autoridad.",
      "",
      "Añade el esquema y omite el puerto de la autoridad."
    ],
    "explanation": "La autoridad reúne el host y el puerto indicados entre las dos barras y el comienzo de la ruta.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 3986 (Sintaxis genérica de URI), apartado 3.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3986.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q56",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Una caché tiene una respuesta que ya ha caducado con must-revalidate y pierde la conexión con el origen. Sin otras respuestas disponibles, ¿cómo debe actuar?",
    "options": [
      "Responder con 304 como si se hubiese validado",
      "Devolver un error, normalmente 504",
      "Entregar la versión caducada como 200",
      "Renovar la vigencia con la hora local"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Falta la confirmación de vigencia que permitiría utilizar la representación almacenada.",
      "",
      "La directiva obliga a revalidar antes de reutilizar la respuesta que perdió su frescura.",
      "La caché carece de confirmación del origen para ampliar el periodo de validez."
    ],
    "explanation": "Al caducar la respuesta se exige validarla con éxito. Si la caché está desconectada debe generar un error, normalmente 504.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9111 (Caché HTTP), apartado 5.2.2.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q57",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Una respuesta HTTP/1.1 usa transferencia chunked con bloques de tamaños hexadecimales A, 10 y 5, seguidos de 0. ¿Cuántos octetos de datos se obtienen tras quitar el enmarcado?",
    "options": [
      "25 octetos",
      "21 octetos",
      "32 octetos",
      "31 octetos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Lee el tamaño 10 como decimal aunque el campo se escribe en hexadecimal.",
      "Omite el primer bloque, cuyo tamaño hexadecimal A equivale a diez.",
      "Cuenta el indicador final de tamaño cero como un byte de datos.",
      ""
    ],
    "explanation": "Los tamaños en decimal son 10, 16 y 5. El bloque de tamaño cero marca el fin de la transferencia.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9112 (HTTP/1.1), apartado 7.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9112.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T08-Q58",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Un servidor HTTP/2 envía GOAWAY con Last-Stream-ID igual a 9. El cliente había abierto los flujos 7, 9 y 11 y aún no tenía respuesta. ¿De cuál puede deducir que el servidor no inició el procesamiento?",
    "options": [
      "Del 9",
      "Del 9 y del 11",
      "Del 11",
      "Del 7"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El valor indicado queda dentro del conjunto que pudo haberse procesado.",
      "Incluir el propio límite presupone erróneamente que la comparación es inclusiva para los descartados.",
      "",
      "Un identificador inferior al límite puede corresponder a una operación ya ejecutada."
    ],
    "explanation": "El límite señala el mayor identificador de flujo iniciado por el par que pudo llegar a procesarse. Los superiores se pueden volver a intentar en otra conexión.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9113 (HTTP/2), apartado 6.8",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9113.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q43",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Un portátil de la organización cambia con frecuencia de red. ¿Qué cortafuegos puede aplicar reglas locales al propio equipo incluso cuando sale de la red corporativa?",
    "options": [
      "Cortafuegos perimetral de la sede",
      "Cortafuegos del segmento de invitados",
      "Cortafuegos instalado en el equipo",
      "Cortafuegos de la subred del CPD"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Protege el tráfico que pasa por el perímetro de esa sede.",
      "Protege ese segmento en vez de seguir al portátil por otras redes.",
      "",
      "Se aplica a flujos que atraviesan la frontera del centro de datos."
    ],
    "explanation": "El filtrado en el host acompaña al portátil y controla las comunicaciones de sus interfaces locales.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, apartado 2.2.1",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q44",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "¿Cómo se denomina el control del tráfico que parte de la red de la organización y se dirige al exterior?",
    "options": [
      "Filtrado de salida",
      "Filtrado de entrada",
      "Reenvío de puertos",
      "Equilibrado de carga"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Examina las comunicaciones que llegan desde fuera del perímetro.",
      "Asocia un puerto de escucha con un destino para dirigir conexiones.",
      "Distribuye peticiones entre destinos que prestan un servicio."
    ],
    "explanation": "El control de salida o egress filtering aplica la política a los paquetes que abandonan la red.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, filtrado de salida",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q45",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Un portátil remoto establece una VPN IPsec hasta el concentrador del organismo para acceder a la intranet. ¿Qué arquitectura utiliza?",
    "options": [
      "De equipo a pasarela",
      "De red a red entre sedes",
      "De equipo a equipo",
      "De pasarela a pasarela"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El portátil individual no actúa como extremo de interconexión de dos sedes.",
      "El propio servidor final de la intranet tendría que terminar la protección IPsec.",
      "Dos dispositivos de red actuarían como extremos en nombre de sus redes."
    ],
    "explanation": "Uno de los extremos es el propio equipo de usuario y el otro es la pasarela que da acceso a la red.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-77 Rev. 1, VPN IPsec, arquitecturas VPN",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q46",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Un filtro IP decide por cabeceras y reglas estáticas para cada paquete, sin recordar comunicaciones anteriores. ¿Qué técnica utiliza?",
    "options": [
      "Inspección de estado de conexión",
      "Intermediación de aplicación",
      "Análisis de sesiones de aplicación",
      "Filtrado de paquetes sin estado"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Exigiría mantener información de las conexiones observadas.",
      "Un proxy terminaría y originaría comunicaciones en nombre de los extremos.",
      "Requeriría asociar datos de distintos paquetes a una sesión.",
      ""
    ],
    "explanation": "Cada decisión se toma con la información disponible en el paquete y la política configurada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, apartado 2.1.1",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q47",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En la arquitectura IPsec, ¿qué base mantiene los parámetros de las asociaciones de seguridad ya establecidas?",
    "options": [
      "SPD",
      "SAD",
      "PAD",
      "MIB"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La base de políticas establece el tratamiento que corresponde a los flujos.",
      "",
      "La base de autorización de pares vincula identidades con permisos de negociación.",
      "La base de información de gestión es un concepto general de administración, distinto del almacén de asociaciones."
    ],
    "explanation": "La base de datos de asociaciones de seguridad reúne los parámetros operativos de cada asociación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4301 (Arquitectura IPsec), apartado 4.4.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4301.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q48",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Dos pasarelas ya tienen una IKE SA y necesitan acordar una nueva Child SA adicional. ¿Qué intercambio de IKEv2 utilizan?",
    "options": [
      "IKE_SA_INIT",
      "IKE_AUTH",
      "CREATE_CHILD_SA",
      "INFORMATIONAL"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Inicia la negociación de una nueva asociación IKE entre los extremos.",
      "Autentica a los interlocutores y suele configurar la primera asociación hija.",
      "",
      "Se destina a gestión, notificaciones y eliminación de asociaciones."
    ],
    "explanation": "Este intercambio permite crear asociaciones hijas adicionales sobre una asociación IKE ya establecida.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 7296 (IKEv2), apartado 1.3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7296.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q49",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "ESP se aplica en modo transporte a un datagrama IPv4 sin opciones que lleva TCP. ¿Dónde aparece la cabecera ESP?",
    "options": [
      "Después de los datos de aplicación",
      "Entre la cabecera TCP y los datos",
      "Delante de la única cabecera IPv4",
      "Entre la cabecera IP y la cabecera TCP"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Al final se sitúan campos de cierre de ESP y no su cabecera de inicio.",
      "Esta posición dejaría fuera de la carga protegida la propia cabecera TCP.",
      "El modo transporte conserva la cabecera IP original al principio del paquete.",
      ""
    ],
    "explanation": "En transporte, ESP se inserta tras la cabecera IPv4 y antes del protocolo de la capa siguiente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4303 (Encapsulating Security Payload), apartado 3.1.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4303.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q50",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Una política exige que todo acceso remoto corporativo pase por puntos de entrada autorizados y gestionados. ¿Qué decisión la materializa?",
    "options": [
      "Aceptar conexiones por cualquier equipo cifrado",
      "Concentrar las conexiones en pasarelas administradas",
      "Permitir acceso directo a cada puesto inventariado",
      "Dejar que cada usuario elija el intermediario"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Cifrar la comunicación no establece por dónde debe entrar en la organización.",
      "",
      "El inventario de puestos no los convierte en puntos de entrada administrados.",
      "Con una elección libre se pierde el control de los puntos habilitados."
    ],
    "explanation": "El control de puntos de acceso gestionados obliga a canalizar las conexiones por las entradas autorizadas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AC-17(3)",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q55",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En NIST SP 800-207, ¿qué componente toma la decisión final de conceder o denegar el acceso a un recurso según las políticas y los datos de contexto?",
    "options": [
      "Punto de aplicación de políticas",
      "Sistema de identidad",
      "Motor de políticas",
      "Administrador de políticas"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Hace efectiva la habilitación, supervisión o terminación de la comunicación con el recurso.",
      "Proporciona información de identidad que se utiliza como entrada para decidir.",
      "",
      "Ejecuta la decisión organizando el establecimiento o cierre del camino de comunicación."
    ],
    "explanation": "El motor evalúa los datos y la política empresarial para decidir si el acceso está justificado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-207, arquitectura de confianza cero, apartado 3, componentes lógicos",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q56",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "La política IPsec permite enviar un flujo de descubrimiento local sin aplicarle AH ni ESP. ¿Qué valor de tratamiento en la SPD expresa esa excepción?",
    "options": [
      "PROTECT",
      "TUNNEL",
      "DISCARD",
      "BYPASS"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Obliga a procesar el flujo con servicios de seguridad IPsec.",
      "Es un modo de aplicación de IPsec y no la acción que lo exceptúa.",
      "El descarte impide que se transmita ese tráfico.",
      ""
    ],
    "explanation": "La acción BYPASS permite que el tráfico atraviese el procesamiento IPsec sin aplicar dicha protección.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4301 (Arquitectura IPsec), apartado 4.4.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4301.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q57",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Una pasarela decide cerrar de forma ordenada una Child SA de IKEv2 que ya no necesita, manteniendo la IKE SA. ¿Cómo comunica la baja al otro extremo?",
    "options": [
      "Con una carga Delete en INFORMATIONAL",
      "Con un nuevo certificado en IKE_AUTH",
      "Con una carga Nonce en CREATE_CHILD_SA",
      "Con una propuesta vacía en IKE_SA_INIT"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La autenticación no comunica la retirada individual de esa asociación hija.",
      "El número de uso único participa en la creación o renovación y no identifica una asociación a borrar.",
      "El primer intercambio de una asociación IKE no sirve de orden de baja."
    ],
    "explanation": "El intercambio informativo admite la eliminación identificada de asociaciones hijas sin cerrar la asociación IKE.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 7296 (IKEv2), apartados 1.4 y 1.4.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7296.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T09-Q58",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Una sede utiliza internamente 10.40.0.0/16. Su perímetro descarta en la entrada de Internet paquetes cuyo origen declare pertenecer a esa red. ¿Qué paquete coincide con el criterio de descarte?",
    "options": [
      "Origen 192.0.2.9 y destino 10.40.1.8",
      "Origen 10.40.255.8 y destino 192.0.2.9",
      "Origen 10.41.0.8 y destino 192.0.2.9",
      "Origen 10.4.0.8 y destino 10.40.2.9"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La dirección interna aparece como destino y la regla se aplica al origen.",
      "",
      "El segundo octeto 41 queda fuera del prefijo de la sede.",
      "El origen pertenece a 10.4.0.0/16, aunque el destino sí esté en la sede."
    ],
    "explanation": "Los dos primeros octetos del origen coinciden con el prefijo interno de dieciséis bits.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, política de filtrado y control de origen",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q43",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En una trama Ethernet, ¿qué campo de cuatro octetos permite al receptor detectar errores en el contenido protegido de la trama?",
    "options": [
      "FCS",
      "SFD",
      "Longitud o tipo",
      "Dirección de origen"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El delimitador señala el comienzo de la trama tras el preámbulo.",
      "Es un campo de dos octetos que indica una longitud o un protocolo.",
      "Son seis octetos que identifican al emisor en la red local."
    ],
    "explanation": "La secuencia de comprobación de trama contiene el valor de control que verifica el receptor.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.3, formato y tamaño de trama Ethernet, estructura de la trama MAC",
    "sourceUrl": "https://www.ieee802.org/3/as/public/0607/802.3as_overview.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q44",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "¿Qué norma IEEE define el control de acceso a la red basado en el puerto de conexión?",
    "options": [
      "802.1AB",
      "802.1X",
      "802.1Q",
      "802.1AX"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Especifica el descubrimiento de estaciones vecinas mediante LLDP.",
      "",
      "Corresponde a redes con puentes e identificación de LAN virtuales.",
      "Regula la agregación de enlaces en un enlace lógico."
    ],
    "explanation": "IEEE 802.1X organiza el acceso controlado mediante la autenticación del equipo o usuario que se conecta.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.1, autenticación de acceso a la red, control de acceso basado en puerto",
    "sourceUrl": "https://1.ieee802.org/security/802-1x/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q45",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "¿Cuál es el valor máximo de VID asignable a una VLAN ordinaria en una etiqueta IEEE 802.1Q?",
    "options": [
      "2047",
      "4095",
      "4096",
      "4094"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Este valor se alcanzaría con once bits de identificador.",
      "Es el valor reservado con todos los bits del VID a uno.",
      "Es la cantidad de combinaciones de doce bits, fuera de su intervalo numérico.",
      ""
    ],
    "explanation": "El intervalo utilizable de identificadores se extiende desde 1 hasta 4094.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.1Q, estructura de la etiqueta VLAN, diapositiva 2",
    "sourceUrl": "https://www.ieee802.org/1/files/public/docs2009/ba-cgunther-vlan-tagging-0309.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q46",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Un equipo IPv4 en Ethernet conoce la IP de otro equipo de la misma LAN pero desconoce su MAC. ¿Cómo envía normalmente la solicitud ARP inicial en el enlace?",
    "options": [
      "En unicast a la MAC del servidor DHCP",
      "En multicast al grupo de enrutadores",
      "En difusión dentro de la LAN",
      "En unicast a la MAC del enrutador"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La resolución de vecinos funciona aunque la configuración IP sea manual.",
      "ARP para IPv4 emplea la capacidad de difusión de Ethernet en este caso.",
      "",
      "El destino está en el propio enlace y el enrutador no es el siguiente salto necesario."
    ],
    "explanation": "La petición se dirige a las estaciones del dominio de difusión para que la que posee la dirección pueda responder.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 826 (ARP), generación de una petición",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc826.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q47",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Un administrador prepara reglas para permitir tráfico VXLAN convencional entre dos extremos. ¿Qué puerto UDP de destino ha asignado IANA a VXLAN?",
    "options": [
      "1812",
      "4789",
      "4500",
      "514"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Es el puerto de autenticación del servicio RADIUS.",
      "",
      "Se utiliza para la encapsulación UDP de IPsec en entornos con traducción de direcciones.",
      "Corresponde al transporte habitual de syslog sobre UDP."
    ],
    "explanation": "RFC 7348 recomienda el puerto de destino UDP 4789 para la encapsulación VXLAN.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 7348 (VXLAN), apartado 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7348.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q48",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En el orden de transmisión Ethernet, ¿qué campo aparece inmediatamente después del delimitador de inicio SFD?",
    "options": [
      "Dirección de destino",
      "Preámbulo",
      "Longitud o tipo",
      "Dirección de origen"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La secuencia de preámbulo precede al delimitador de inicio.",
      "Las dos direcciones aparecen antes del campo de longitud o tipo.",
      "Se transmite después de la dirección de destino."
    ],
    "explanation": "La cabecera MAC empieza por los seis octetos de dirección del receptor tras el SFD.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.3, formato y tamaño de trama Ethernet, estructura de la trama MAC",
    "sourceUrl": "https://www.ieee802.org/3/as/public/0607/802.3as_overview.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q49",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Se observa la dirección Ethernet 02:00:00:00:01:0a. ¿Qué clasificación se obtiene de los dos bits menos significativos del primer octeto?",
    "options": [
      "Individual y de administración universal",
      "De grupo y de administración local",
      "Individual y de administración local",
      "De grupo y de administración universal"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La clasificación universal requeriría el bit local a cero.",
      "El bit que señalaría un grupo no está activado en 02.",
      "",
      "Sería necesario invertir ambos bits respecto del prefijo observado."
    ],
    "explanation": "En 02 hexadecimal el bit de grupo vale cero y el bit local vale uno.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9542 (Parámetros de IEEE 802 para protocolos de Internet), apartado 2.1.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9542.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q50",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Una captura Ethernet II sin etiquetas muestra EtherType 0x86DD. ¿Qué cabecera se espera inmediatamente a continuación?",
    "options": [
      "La etiqueta de VLAN de cliente",
      "La cabecera de IPv4",
      "La cabecera de ARP",
      "La cabecera básica de IPv6"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El identificador habitual de una etiqueta de cliente es 8100.",
      "IPv4 se identifica mediante el código hexadecimal 0800.",
      "El código asignado para ARP en Ethernet es 0806.",
      ""
    ],
    "explanation": "El código hexadecimal 86DD señala que el campo de datos contiene un paquete IPv6.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 2464 (IPv6 sobre Ethernet), apartado 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2464.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q55",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Un puente recibe una trama con etiqueta 802.1Q y VID igual a cero. ¿Cómo se interpreta ese valor?",
    "options": [
      "Solicita crear una nueva VLAN cero",
      "Aporta prioridad sin indicar una VLAN concreta",
      "Señala que la trama carece de etiqueta",
      "Identifica la VLAN de gestión del equipo"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El identificador cero no asigna una VLAN ordinaria ni inicia su creación.",
      "",
      "El campo VID existe dentro de una etiqueta presente en la trama.",
      "La VLAN de gestión se establece mediante configuración del administrador."
    ],
    "explanation": "Una trama con VID cero puede transportar prioridad y se clasifica en la VLAN que corresponda al ingreso.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.1Q, estructura de la etiqueta VLAN, diapositivas 2 y 3",
    "sourceUrl": "https://www.ieee802.org/1/files/public/docs2009/ba-cgunther-vlan-tagging-0309.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q56",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En un puente con IGMP snooping, ¿qué tratamiento recomienda RFC 4541 para un paquete IPv4 de datos que no es IGMP y va a 224.0.0.9?",
    "options": [
      "Restringirlo a los puertos con informe IGMP del grupo",
      "Descartarlo cuando no haya un informe registrado",
      "Reenviarlo por todos los puertos de salida de la VLAN",
      "Enviarlo únicamente al puerto del consultor IGMP"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese filtrado ordinario excluiría receptores de este intervalo de control local.",
      "La ausencia de un informe es precisamente el motivo para el tratamiento especial.",
      "",
      "La excepción se aplica a datos dirigidos al grupo y no los limita al consultor."
    ],
    "explanation": "Los destinos 224.0.0.x reciben tratamiento especial porque muchos emisores de control local no generan informes de pertenencia.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4541 (IGMP y MLD snooping), apartado 2.1.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4541.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q57",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Se transporta por VXLAN una trama interna de 1 514 octetos sin FCS. La red exterior usa IPv4 sin opciones, UDP y una cabecera VXLAN de 8 octetos. ¿Qué tamaño tiene el paquete IP exterior sin la cabecera Ethernet exterior?",
    "options": [
      "1 550 octetos",
      "1 564 octetos",
      "1 542 octetos",
      "1 536 octetos"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Cuenta también catorce octetos de la cabecera Ethernet exterior.",
      "Se ha sumado la cabecera IPv4 y una sola de las dos cabeceras de ocho octetos.",
      "Parte de 1 500 octetos y omite la cabecera Ethernet interna que viaja encapsulada."
    ],
    "explanation": "A la trama interna se añaden 20 octetos de IPv4, 8 de UDP y 8 de VXLAN. La suma es 1 550.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 7348 (VXLAN), apartado 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7348.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B4-T10-Q58",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Se envía una trama Ethernet básica de tamaño mínimo que ya incluye la FCS. ¿Cuántos octetos se transmiten desde el inicio del preámbulo hasta el final de la FCS, sin intervalo entre tramas?",
    "options": [
      "64 octetos",
      "71 octetos",
      "76 octetos",
      "72 octetos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es el tamaño mínimo contado desde la dirección de destino, sin preámbulo ni delimitador.",
      "Añade el preámbulo de siete octetos pero olvida el delimitador de inicio.",
      "Suma de nuevo la FCS de cuatro octetos que ya estaba incluida en los 64.",
      ""
    ],
    "explanation": "La trama mínima tiene 64 octetos. El preámbulo de siete y el delimitador de uno añaden ocho.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.3, formato y tamaño de trama Ethernet, formato del preámbulo y trama básica",
    "sourceUrl": "https://www.ieee802.org/3/as/public/0607/802.3as_overview.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  }
]
