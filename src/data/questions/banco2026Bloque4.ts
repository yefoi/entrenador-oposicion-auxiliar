import type { Question } from '../../domain/types.ts'

export const banco2026Bloque4: Question[] = [
  {
    "id": "B4-T01-Q31",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "En Windows, ¿qué orden de PowerShell consulta el estado del servicio de cola de impresión identificado por Spooler?",
    "options": [
      "Get-Process -Name Spooler",
      "Get-Item -Path Spooler",
      "Get-Service -Name Spooler",
      "Get-Module -Name Spooler"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Busca un proceso por nombre y no consulta el estado del servicio registrado.",
      "Busca un elemento en el proveedor de la ruta actual, no en el administrador de servicios.",
      "",
      "Recupera módulos de PowerShell y no servicios de Windows."
    ],
    "explanation": "Get-Service obtiene el objeto de servicio e incluye su propiedad de estado.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, Get-Service, parámetro Name",
    "sourceUrl": "https://learn.microsoft.com/es-es/powershell/module/microsoft.powershell.management/get-service",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q32",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Un administrador quiere consultar si la unidad de systemd llamada informes.service está activa ahora. ¿Qué orden responde directamente a esa pregunta?",
    "options": [
      "systemctl is-active informes.service",
      "systemctl list-timers informes.service",
      "systemctl cat informes.service",
      "systemctl is-enabled informes.service"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Enumera temporizadores, no el estado activo del servicio.",
      "Muestra los archivos que definen la unidad y sus modificaciones.",
      "Consulta si está habilitada y no si se encuentra actualmente en ejecución."
    ],
    "explanation": "Comprueba el estado activo actual de la unidad indicada.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de systemctl, is-active",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q33",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "En GNU/Linux queda espacio en disco, pero se sospecha que se han agotado los inodos en /var. ¿Qué orden muestra su ocupación?",
    "options": [
      "ls -ld /var",
      "df -h /var",
      "df -i /var",
      "du -s /var"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Muestra las propiedades de la entrada de directorio y no la capacidad del sistema de archivos.",
      "Muestra tamaños de bloques en unidades legibles y no el recuento de inodos.",
      "",
      "Resume el espacio ocupado por los archivos del árbol."
    ],
    "explanation": "La opción -i cambia el informe de bloques a inodos usados, libres y totales.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "GNU Coreutils, df, opción --inodes",
    "sourceUrl": "https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q34",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Antes de actualizar un servidor Debian se quiere ver qué haría apt-get upgrade sin llevar a cabo los cambios. ¿Qué opción se añade?",
    "options": [
      "--simulate",
      "--assume-yes",
      "--show-upgraded",
      "--quiet"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Responde afirmativamente a las confirmaciones y puede ejecutar cambios.",
      "Muestra los paquetes que se actualizarán sin convertir la orden en simulación.",
      "Reduce los mensajes de salida pero no evita las acciones."
    ],
    "explanation": "La simulación calcula las operaciones previstas sin aplicarlas al sistema.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Debian, manual de apt-get, opción --simulate",
    "sourceUrl": "https://manpages.debian.org/trixie/apt/apt-get.8.es.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q35",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "¿Qué opción de sfc en Windows verifica la integridad del conjunto de archivos protegidos sin efectuar reparaciones?",
    "options": [
      "/scanfile",
      "/verifyonly",
      "/verifyfile",
      "/scannow"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Comprueba y trata de reparar un archivo designado.",
      "",
      "Se aplica a la ruta de un archivo específico, no al conjunto completo.",
      "Además de examinar los archivos intenta reparar los dañados."
    ],
    "explanation": "El modo de verificación comprueba los archivos protegidos y no intenta corregirlos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, comprobador de archivos del sistema, parámetro /verifyonly",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/sfc",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q36",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "¿Qué orden de systemd permite conocer el espacio total que ocupan los diarios activos y archivados accesibles?",
    "options": [
      "journalctl --list-boots",
      "journalctl --header",
      "journalctl --verify",
      "journalctl --disk-usage"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Enumera los arranques de los que se conservan registros.",
      "Muestra información interna de las cabeceras de los diarios.",
      "Comprueba la consistencia interna de los ficheros del diario.",
      ""
    ],
    "explanation": "El informe suma la ocupación de los archivos del diario activos y archivados.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de journalctl, opción --disk-usage",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q37",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Se requiere ejecutar con chkdsk un examen en línea de un volumen NTFS identificado como D:. ¿Qué opción lo solicita directamente?",
    "options": [
      "/offlinescanandfix",
      "/spotfix",
      "/scan",
      "/x"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ordena un examen y reparación con el volumen fuera de línea.",
      "Solicita la corrección puntual de problemas de NTFS.",
      "",
      "Fuerza que el volumen se desmonte cuando resulta necesario."
    ],
    "explanation": "La opción pide un análisis en línea del volumen NTFS.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, comprobación de volúmenes, parámetro /scan",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/chkdsk",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q38",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Tras interrumpirse una instalación en Debian se quieren localizar paquetes parcialmente instalados o con datos de control inconsistentes. ¿Qué consulta sirve para esta comprobación?",
    "options": [
      "dpkg --listfiles bash",
      "dpkg --print-architecture",
      "dpkg --get-selections",
      "dpkg --audit"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Enumera ficheros asociados a un paquete concreto.",
      "Devuelve el nombre de la arquitectura principal de paquetes.",
      "Muestra las selecciones de paquetes y no ejecuta la comprobación de coherencia.",
      ""
    ],
    "explanation": "La auditoría realiza comprobaciones de coherencia de la base de paquetes y señala estados incompletos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Debian, manual de dpkg, opción --audit",
    "sourceUrl": "https://manpages.debian.org/trixie/dpkg/dpkg.1.es.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q39",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Tras modificar la configuración interna de un servicio que admite recarga en caliente, se quiere que la relea manteniendo su proceso. ¿Qué operación de systemctl se solicita?",
    "options": [
      "reload",
      "restart",
      "reset-failed",
      "daemon-reload"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Detiene y vuelve a arrancar el servicio en vez de pedir la recarga en caliente.",
      "Limpia el estado de fallo registrado sin pedir una relectura de configuración.",
      "Recarga los archivos de unidades en el gestor de systemd."
    ],
    "explanation": "Pide al propio servicio que recargue su configuración según el mecanismo que tenga implementado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de systemctl, reload",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemctl.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q40",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "En PowerShell, ¿qué parámetro de Get-Service permite consultar los servicios que deben funcionar para que arranque el servicio seleccionado?",
    "options": [
      "-Exclude",
      "-RequiredServices",
      "-DisplayName",
      "-DependentServices"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Filtra los resultados excluyendo nombres que coinciden con el patrón.",
      "",
      "Permite seleccionar el servicio por el nombre mostrado al usuario.",
      "Recorre la relación inversa y devuelve los servicios que dependen del seleccionado."
    ],
    "explanation": "Devuelve los servicios de los que depende el objeto seleccionado, en la dirección solicitada.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, Get-Service, parámetros RequiredServices y DependentServices",
    "sourceUrl": "https://learn.microsoft.com/es-es/powershell/module/microsoft.powershell.management/get-service",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q41",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Un temporizador de systemd configurado con OnCalendar y Persistent=true omitió tres ejecuciones mientras el equipo estuvo apagado. Sin demora aleatoria, ¿qué hace al reactivarse?",
    "options": [
      "Borra el calendario y desactiva la unidad",
      "Ejecuta el servicio tres veces de forma consecutiva",
      "Espera al siguiente instante del calendario",
      "Activa el servicio una vez para compensar el intervalo"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Persistir el instante anterior no modifica las reglas de activación.",
      "No se construye una cola con cada una de las ocurrencias perdidas.",
      "Ignoraría la recuperación que se habilitó con Persistent.",
      ""
    ],
    "explanation": "Persistent comprueba si se perdió al menos una activación y dispara una recuperación, sin reproducir cada fecha.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "systemd, unidades temporizadoras, directiva Persistent",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q42",
    "topicId": "B4-T01",
    "blockId": "IV",
    "statement": "Un servicio de larga duración con Restart=on-failure finaliza por sí mismo con código 0 y no tiene otras directivas de reinicio. ¿Qué ocurre por esa política?",
    "options": [
      "Vuelve a iniciarse tras el intervalo RestartSec",
      "Queda detenido al tratarse de una salida limpia",
      "Se marca como fallido por terminar el proceso",
      "Se reinicia hasta alcanzar el límite de intentos"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La demora solo interviene si hay una causa que ordena reiniciar.",
      "",
      "En este caso la salida limpia no es una condición de error.",
      "El límite no crea por sí mismo un motivo de reinicio."
    ],
    "explanation": "El código cero indica éxito y no satisface la condición de reinicio por fallo.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "systemd, unidades de servicio, tabla de condiciones de reinicio, Restart",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/systemd.service.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q31",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "¿Qué utilidad de PostgreSQL realiza un volcado lógico de una base de datos concreta para su posterior restauración?",
    "options": [
      "pg_restore",
      "pg_ctl",
      "pg_dump",
      "pg_isready"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Lee un archivo de volcado no plano para restaurar el contenido.",
      "Gestiona el ciclo de vida de una instancia de servidor.",
      "",
      "Consulta si el servidor acepta conexiones."
    ],
    "explanation": "Genera una representación lógica de los objetos y datos de una base seleccionada.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_dump, descripción",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgdump.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q32",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Dos discos de 4 TB se configuran como espejo RAID 1 de dos copias. Despreciando metadatos, ¿qué capacidad útil se obtiene?",
    "options": [
      "4 TB",
      "6 TB",
      "8 TB",
      "2 TB"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esa cifra no permite mantener dos copias completas en ocho TB físicos.",
      "Sumar las dos capacidades ignora la duplicación del contenido.",
      "Se ha dividido dos veces la capacidad total entre dos."
    ],
    "explanation": "Cada dato se almacena en los dos discos, por lo que la capacidad útil es la de uno.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, niveles RAID de md, apartado RAID1",
    "sourceUrl": "https://man7.org/linux/man-pages/man4/md.4.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q33",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "En LVM2, ¿qué orden crea un grupo nuevo a partir de volúmenes físicos ya inicializados?",
    "options": [
      "vgextend",
      "vgcreate",
      "lvcreate",
      "pvcreate"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Añade volúmenes físicos a un grupo ya creado.",
      "",
      "Crea un volumen lógico dentro de un grupo existente.",
      "Inicializa un dispositivo como volumen físico de LVM."
    ],
    "explanation": "Crea el grupo de volúmenes que reúne los dispositivos físicos indicados.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, gestor de volúmenes lógicos LVM2, comandos de grupos de volúmenes",
    "sourceUrl": "https://man7.org/linux/man-pages/man8/lvm.8.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q34",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Ya se ha guardado cada base de un clúster PostgreSQL. ¿Qué orden permite exportar por separado los roles y espacios de tablas globales sin volcar las bases?",
    "options": [
      "pg_dump --schema-only",
      "pg_dumpall --globals-only",
      "pg_dumpall --tablespaces-only",
      "pg_dumpall --roles-only"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Extrae definiciones de una base, sin cubrir el conjunto de objetos globales.",
      "",
      "No cubre las definiciones de los roles.",
      "Deja fuera los espacios de tablas que también se necesitan."
    ],
    "explanation": "Incluye objetos globales del clúster como roles y tablespaces, que no pertenecen a una única base.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_dumpall, opción --globals-only",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pg-dumpall.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q35",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Se dispone de un volcado de PostgreSQL en formato personalizado. ¿Qué operación enumera su contenido antes de seleccionar objetos para restaurar?",
    "options": [
      "pg_restore --schema-only",
      "pg_restore --data-only",
      "pg_restore --list",
      "pg_restore --clean"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Pide restaurar definiciones en lugar de generar la lista de contenido.",
      "Limita la restauración a los datos del archivo.",
      "",
      "Solicita eliminar los objetos que se van a restaurar antes de recrearlos."
    ],
    "explanation": "La lista refleja la tabla de contenidos del archivo y puede usarse para preparar una restauración selectiva.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_restore, opción --list",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgrestore.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q36",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Un conjunto RAID 6 tiene ocho discos activos de 2 TB sin repuestos. Ignorando metadatos, ¿qué capacidad útil deja la doble paridad?",
    "options": [
      "8 TB",
      "12 TB",
      "14 TB",
      "16 TB"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Equivale a dedicar la mitad del espacio a réplicas completas.",
      "",
      "Descuenta el equivalente de un solo disco de paridad.",
      "Es la suma bruta de los ocho discos antes de la redundancia."
    ],
    "explanation": "El equivalente de dos discos se emplea en paridad y quedan seis unidades de 2 TB útiles.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, niveles RAID de md, apartado RAID6",
    "sourceUrl": "https://man7.org/linux/man-pages/man4/md.4.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q37",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "En PostgreSQL se quiere reutilizar el espacio de versiones muertas de filas, evitando la reescritura completa de la tabla. ¿Qué operación ordinaria corresponde?",
    "options": [
      "VACUUM FULL",
      "ANALYZE sin VACUUM",
      "REINDEX TABLE",
      "VACUUM sin FULL"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Reescribe la tabla para compactarla y exige un bloqueo más fuerte.",
      "Actualiza estadísticas para el planificador y no recupera las versiones muertas.",
      "Reconstruye los índices y no sustituye la limpieza de la tabla.",
      ""
    ],
    "explanation": "El mantenimiento normal recupera espacio para reutilizarlo dentro de la tabla sin la reescritura de FULL.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, VACUUM, descripción de VACUUM y FULL",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-vacuum.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q38",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Una máquina de Hyper-V debe generar puntos de control de producción y fallar si no puede hacerlo, sin recurrir al tipo estándar. ¿Qué valor de CheckpointType se configura?",
    "options": [
      "Production",
      "Standard",
      "Disabled",
      "ProductionOnly"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Permite usar uno estándar como alternativa si falla el intento de producción.",
      "Selecciona directamente el tipo de punto de control que se quiere evitar.",
      "Impide crear también los puntos de control de producción.",
      ""
    ],
    "explanation": "Prohíbe pasar a un punto de control estándar cuando falla el de producción.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, puntos de control de Hyper-V, tipos de puntos de control",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows-server/virtualization/hyper-v/checkpoints",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q39",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "Dos volúmenes lógicos finos de 600 GiB comparten un área física de datos de 800 GiB. Con escrituras nuevas sobre bloques distintos, ¿qué riesgo se debe vigilar?",
    "options": [
      "Limitar automáticamente cada volumen a 400 GiB exactos",
      "Reservar necesariamente 1.200 GiB físicos al crear los volúmenes",
      "Crear una copia redundante al superar los 800 GiB",
      "Agotar el área de datos antes de llenar los dos volúmenes"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Compartir el área no establece un reparto fijo por mitades.",
      "El aprovisionamiento fino difiere la asignación de bloques físicos.",
      "La capacidad lógica anunciada no aporta almacenamiento redundante.",
      ""
    ],
    "explanation": "La suma de capacidades virtuales supera la reserva física y la asignación crece con las escrituras.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, volúmenes de aprovisionamiento fino, asignación de espacio y monitorización",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/lvmthin.7.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q40",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "En PostgreSQL 18 se quiere ejecutar un volcado paralelo con varios trabajadores de pg_dump. ¿Qué formato de salida lo admite?",
    "options": [
      "Directorio, -Fd",
      "Archivo tar, -Ft",
      "Texto SQL, -Fp",
      "Personalizado, -Fc"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El contenedor tar no admite la escritura paralela de pg_dump.",
      "El script plano no admite varios trabajadores de volcado.",
      "Admite restauración paralela, lo que no equivale a volcado paralelo."
    ],
    "explanation": "El formato de directorio permite que varios trabajadores escriban archivos de tablas en paralelo.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, pg_dump, opciones -F y -j",
    "sourceUrl": "https://www.postgresql.org/docs/18/app-pgdump.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q41",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "El administrador de PostgreSQL 18 indica como objetivo el identificador de una transacción confirmada y quiere detenerse justo antes de incluir su efecto. ¿Qué valor adicional debe configurar?",
    "options": [
      "recovery_target_inclusive = off",
      "recovery_target_action = 'shutdown'",
      "recovery_target_inclusive = on",
      "recovery_target_action = 'pause'"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Apaga el servidor al alcanzar el objetivo, pero no cambia el lado del límite en que se detiene.",
      "Con el valor activado también se incluye el efecto de la transacción objetivo.",
      "Determina qué hacer al llegar al objetivo, sin cambiar qué transacción se incluye."
    ],
    "explanation": "Con un objetivo por identificador, desactivar la inclusión detiene la recuperación antes de la transacción elegida.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, configuración de la recuperación, parámetro recovery_target_inclusive",
    "sourceUrl": "https://www.postgresql.org/docs/18/runtime-config-wal.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q42",
    "topicId": "B4-T02",
    "blockId": "IV",
    "statement": "En una recuperación PostgreSQL se desea parar según una fecha y hora de confirmación, no por una posición del registro ni por un nombre. ¿Qué parámetro lo expresa?",
    "options": [
      "recovery_target_lsn",
      "recovery_target_name",
      "recovery_target_time",
      "recovery_target_xid"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Identifica una posición concreta del registro de escritura anticipada.",
      "Selecciona un punto de restauración creado con un nombre.",
      "",
      "El criterio es un identificador de transacción y no una hora."
    ],
    "explanation": "Este parámetro selecciona un instante de destino durante la reproducción de las transacciones.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, configuración de la recuperación, parámetros de destino de la recuperación",
    "sourceUrl": "https://www.postgresql.org/docs/18/runtime-config-wal.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q31",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un organismo alquila máquinas virtuales, instala el sistema operativo invitado y administra sus aplicaciones. ¿Qué modelo de servicio de nube utiliza?",
    "options": [
      "Nube comunitaria",
      "PaaS",
      "IaaS",
      "SaaS"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La característica descrita define responsabilidades del servicio, no la comunidad de usuarios.",
      "El cliente despliega aplicaciones en una plataforma cuyo sistema operativo administra el proveedor.",
      "",
      "El usuario consume una aplicación ya proporcionada como servicio."
    ],
    "explanation": "El cliente gestiona el sistema operativo y el software desplegado sobre recursos de infraestructura ofrecidos por el proveedor.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, modelos de servicio",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q32",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "El equipo sube el código de su aplicación a un entorno administrado que proporciona el lenguaje y las bibliotecas. El proveedor mantiene el sistema operativo. ¿Qué modalidad describe el NIST?",
    "options": [
      "Nube pública",
      "PaaS",
      "SaaS",
      "IaaS"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El carácter público depende de a quién se ofrece la nube y no de la capa gestionada.",
      "",
      "La aplicación final sería del proveedor y se consumiría ya preparada.",
      "En la infraestructura como servicio el cliente administra el sistema operativo invitado."
    ],
    "explanation": "El cliente controla el despliegue de su aplicación y el proveedor gestiona la plataforma subyacente.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, modelos de servicio",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q33",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Una unidad utiliza desde el navegador la aplicación completa de gestión de incidencias del proveedor y solo modifica preferencias de usuario. ¿Qué modelo encaja?",
    "options": [
      "Nube híbrida",
      "IaaS",
      "PaaS",
      "SaaS"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El acceso por navegador no implica integrar infraestructuras de nube distintas.",
      "El equipo no recibe recursos de cómputo para instalar su propio entorno.",
      "La unidad no está desplegando código propio sobre un entorno contratado.",
      ""
    ],
    "explanation": "Se consume software del proveedor listo para usar y el cliente conserva una configuración limitada.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, modelos de servicio",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q34",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Una nube de uso exclusivo de un ministerio es administrada por un tercero en instalaciones externas. ¿Qué modelo de despliegue permite expresamente esta combinación?",
    "options": [
      "Nube privada",
      "Nube pública",
      "Nube comunitaria",
      "Nube híbrida"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La infraestructura descrita no se ofrece de forma abierta al público general.",
      "No se ha reservado a una comunidad de varias organizaciones con intereses comunes.",
      "No se describe una composición de infraestructuras de nube diferenciadas."
    ],
    "explanation": "La exclusividad para una organización es compatible con gestión externa y alojamiento fuera de sus instalaciones.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, modelos de despliegue",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q35",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Una entidad integra una nube privada y una pública que siguen siendo independientes, con portabilidad de aplicaciones para absorber picos de demanda. ¿Cómo clasifica el NIST el conjunto?",
    "options": [
      "Nube híbrida",
      "Nube pública única",
      "Nube privada aislada",
      "Nube comunitaria"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La infraestructura de uso privado conserva una identidad diferenciada.",
      "La descripción incluye una segunda nube pública conectada.",
      "Ese modelo se organiza alrededor de una comunidad específica de consumidores."
    ],
    "explanation": "Combina infraestructuras de nube distintas unidas por tecnología que permite trasladar datos o aplicaciones.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, modelos de despliegue",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q36",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "En Kubernetes se desea que cada nodo apto tenga una copia de un agente de registro y que los nodos nuevos la reciban automáticamente. ¿Qué recurso lo gestiona?",
    "options": [
      "CronJob",
      "DaemonSet",
      "Service",
      "Job"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Programa trabajos con una periodicidad y no una copia permanente por nodo.",
      "",
      "Permite acceder a un conjunto de destinos de red y no distribuye agentes.",
      "Se ocupa de que una tarea llegue a completarse correctamente."
    ],
    "explanation": "El controlador mantiene un pod del agente en cada nodo que cumple las condiciones definidas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, DaemonSet, función de DaemonSet",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/controllers/daemonset/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q37",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un contenedor de Kubernetes sigue vivo pero necesita dejar de recibir tráfico de un Service mientras actualiza su caché. ¿Qué sonda indica que aún no está listo para servir peticiones?",
    "options": [
      "livenessProbe",
      "startupProbe",
      "postStart",
      "readinessProbe"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Sus fallos reiterados pueden provocar el reinicio del contenedor.",
      "Protege el período inicial de arranque, no la disponibilidad posterior durante el servicio.",
      "Es un gancho de ciclo de vida ejecutado al iniciar el contenedor.",
      ""
    ],
    "explanation": "Una prueba de disponibilidad fallida retira al pod de los destinos listos del servicio ordinario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, sondas de salud, sondas de disponibilidad",
    "sourceUrl": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q38",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "¿Qué puerto TCP reserva la RFC 6409 para la presentación de mensajes por un cliente a su agente de envío, con posibilidad de negociar STARTTLS?",
    "options": [
      "465",
      "25",
      "587",
      "993"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se utiliza para la presentación de correo con TLS implícito desde la conexión.",
      "Es el puerto habitual de transferencia SMTP entre servidores.",
      "",
      "Se emplea para acceder al buzón mediante IMAP con TLS implícito."
    ],
    "explanation": "Ese puerto distingue el servicio de presentación de correo de la transferencia ordinaria entre servidores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 6409 (Envío de mensajes de correo), apartado 3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc6409.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q39",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Durante una transacción SMTP, ¿qué orden se repite para indicar cada destinatario del sobre?",
    "options": [
      "EHLO",
      "RCPT TO",
      "DATA",
      "MAIL FROM"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Inicia el diálogo extendido e identifica al cliente ante el servidor.",
      "",
      "Da paso al envío del contenido del mensaje.",
      "Inicia la transacción indicando la dirección del remitente del sobre."
    ],
    "explanation": "Introduce una dirección de destinatario del sobre por cada orden aceptada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5321 (SMTP), apartado 4.1.1.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5321.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q40",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "En POP3 se marca un mensaje con DELE y se interrumpe la conexión en estado TRANSACTION antes de enviar QUIT. Según el protocolo, ¿qué hace el servidor con ese mensaje?",
    "options": [
      "Lo traslada a una carpeta de eliminados",
      "Lo elimina al iniciarse la sesión siguiente",
      "Lo elimina al recibir la orden DELE",
      "Conserva el mensaje al no entrar en UPDATE"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "POP3 no define esa operación automática de traslado.",
      "Las marcas de la sesión interrumpida no se aplican al nuevo inicio.",
      "DELE marca el mensaje y el borrado efectivo se difiere.",
      ""
    ],
    "explanation": "Al terminar la sesión de forma anormal no se pasa a la fase que aplica las marcas de borrado.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 1939 (POP3), apartados 5 y 6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1939.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q41",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Un cliente IMAP4rev2 conserva UID de un buzón entre sesiones. ¿Qué valor debe comprobar para saber si puede seguir interpretando esos UID con la misma validez?",
    "options": [
      "UIDNEXT",
      "EXISTS",
      "UIDVALIDITY",
      "PERMANENTFLAGS"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se refiere al valor previsto para el siguiente identificador único.",
      "Informa del número de mensajes existentes en ese buzón.",
      "",
      "Indica qué banderas de mensaje pueden mantenerse de forma permanente."
    ],
    "explanation": "Un cambio de UIDVALIDITY invalida la correspondencia previa de identificadores únicos del buzón.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9051 (IMAP4rev2), apartado 2.3.1.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9051.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q42",
    "topicId": "B4-T03",
    "blockId": "IV",
    "statement": "Dos contenedores ordinarios de un mismo pod de Kubernetes quieren escuchar sobre la misma IP del pod y el mismo puerto TCP, sin reutilización del puerto. ¿Qué característica explica el conflicto?",
    "options": [
      "Comparten el espacio de nombres de red y los puertos",
      "Cada contenedor tiene una IP de pod diferente",
      "Usan por defecto distintos espacios de red internos",
      "El Service impone un puerto único a todo el clúster"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Las direcciones separadas son propias de pods distintos en el modelo normal.",
      "Dentro del mismo pod el modelo de red precisamente los reúne.",
      "El conflicto ocurre localmente en el pod y no por una reserva global de Service."
    ],
    "explanation": "Los contenedores de un pod comparten dirección y puertos, por lo que ambos no pueden reservar el mismo extremo en esas condiciones.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, documentación de los pods, redes de un pod",
    "sourceUrl": "https://kubernetes.io/docs/concepts/workloads/pods/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q31",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "¿Qué opción de DHCPv4 comunica al cliente una lista de enrutadores de su subred para salir hacia otras redes?",
    "options": [
      "Opción 3",
      "Opción 1",
      "Opción 51",
      "Opción 6"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Transporta la máscara de subred del cliente.",
      "Especifica la duración de la concesión de dirección IP.",
      "Contiene las direcciones de los servidores de nombres DNS."
    ],
    "explanation": "Router Option incluye las direcciones de los enrutadores disponibles en la subred del cliente.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 2132 (Opciones de DHCP y BOOTP), apartado 3.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2132.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q32",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "En LDAP, ¿qué operación permite al cliente establecer su identidad de autenticación en la sesión?",
    "options": [
      "Bind",
      "Search",
      "Compare",
      "Modify"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Realiza búsquedas de entradas y atributos en el directorio.",
      "Comprueba la relación entre un valor de aserción y un atributo.",
      "Solicita modificar los atributos de una entrada del directorio."
    ],
    "explanation": "El intercambio Bind permite seleccionar un mecanismo y aportar credenciales para autenticarse.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4511 (LDAP), apartado 4.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4511.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q33",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Una plataforma central recibe registros de flujos IPFIX exportados por varios equipos. ¿Qué función desempeña la plataforma receptora?",
    "options": [
      "Proceso de medición",
      "Proceso exportador",
      "Punto de observación",
      "Proceso colector"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Genera registros de flujo a partir de las observaciones de paquetes.",
      "Es el que envía las plantillas y registros al colector.",
      "Es el lugar donde se observa el paso de paquetes en la red.",
      ""
    ],
    "explanation": "El colector recibe e interpreta los registros IPFIX enviados por los exportadores.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 7011 (IPFIX), apartado 2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7011.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q34",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Un puerto tiene ifAdminStatus en up e ifOperStatus en down. ¿Qué conclusión está respaldada por esos dos valores?",
    "options": [
      "La velocidad negociada es inferior a la configurada",
      "Está habilitado administrativamente, pero no está operativo",
      "El puerto pertenece a una VLAN distinta de la esperada",
      "Está deshabilitado y continúa transmitiendo datos"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Los estados no expresan cifras de velocidad ni la negociación.",
      "",
      "Los dos campos no identifican la VLAN configurada.",
      "Esa lectura intercambia los significados de ambos indicadores."
    ],
    "explanation": "El primer estado refleja la intención de gestión y el segundo el estado de funcionamiento real.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 2863 (MIB de interfaces), definiciones de ifAdminStatus e ifOperStatus",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2863.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q35",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Al consultar una tabla grande por SNMPv2, ¿qué operación permite solicitar varias filas sucesivas en una sola petición usando max-repetitions?",
    "options": [
      "GetNextRequest",
      "SetRequest",
      "GetBulkRequest",
      "InformRequest"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Pide el sucesor de cada identificador sin el parámetro de repeticiones.",
      "Propone asignar valores a objetos gestionados.",
      "",
      "Envía una notificación que requiere confirmación del receptor."
    ],
    "explanation": "Recorre conjuntos de objetos con repeticiones para reducir los intercambios con el agente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3416 (Operaciones de SNMP), apartado 4.2.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3416.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q36",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Un servidor RADIUS necesita que el usuario aporte información adicional antes de decidir si acepta el acceso. ¿Qué tipo de respuesta envía?",
    "options": [
      "Access-Reject",
      "Access-Challenge",
      "Access-Accept",
      "Accounting-Response"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Comunica el rechazo de la petición de acceso.",
      "",
      "Indica que se cumplen las condiciones para conceder el acceso.",
      "Confirma una operación de contabilización de la sesión."
    ],
    "explanation": "Plantea un reto al cliente para que obtenga y remita información adicional.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 2865 (RADIUS), apartado 4.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2865.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q37",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Al comenzar la adquisición de direcciones por DHCPv6, un cliente busca servidores disponibles. ¿Qué mensaje envía en el intercambio ordinario de cuatro mensajes?",
    "options": [
      "Advertise",
      "Renew",
      "Solicit",
      "Request"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Lo envía un servidor para ofrecer su disponibilidad al cliente.",
      "Se utiliza para ampliar la vigencia de asignaciones existentes.",
      "",
      "Se usa para solicitar la configuración al servidor ya seleccionado."
    ],
    "explanation": "El cliente inicia el descubrimiento y puede recibir mensajes Advertise de los servidores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9915 (DHCPv6), tipos de mensaje DHCPv6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9915.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q38",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Una búsqueda LDAP debe incluir las entradas hijas inmediatas de una unidad organizativa, excluyendo la propia unidad y sus nietas. ¿Qué ámbito se configura?",
    "options": [
      "wholeSubtree",
      "baseObject",
      "derefAlways",
      "singleLevel"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Incluye la base y los niveles inferiores del subárbol.",
      "Evalúa únicamente la entrada base de la búsqueda.",
      "Regula la resolución de alias y no la profundidad de búsqueda.",
      ""
    ],
    "explanation": "Se limita al nivel inmediatamente inferior a la entrada que actúa como base.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4511 (LDAP), apartado 4.5.1.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4511.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q39",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Se quiere que una notificación de gestión SNMP genere una respuesta de confirmación del receptor. ¿Qué PDU se usa para la notificación?",
    "options": [
      "SetRequest-PDU",
      "InformRequest-PDU",
      "SNMPv2-Trap-PDU",
      "GetResponse-PDU"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La escritura de objetos no es un mecanismo de notificación de eventos.",
      "",
      "La trampa es una notificación sin confirmación protocolaria.",
      "Una respuesta devuelve resultados de una solicitud previa y no inicia el informe."
    ],
    "explanation": "A diferencia de una trampa, la operación de informe espera una Response-PDU del destinatario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3416 (Operaciones de SNMP), apartados 4.2.6 y 4.2.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3416.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q40",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "En syslog, un mensaje tiene código de instalación 16 y severidad 4. ¿Qué número corresponde al valor PRI antes de encerrarlo entre signos angulares?",
    "options": [
      "132",
      "20",
      "48",
      "128"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La suma directa ignora el desplazamiento de la instalación.",
      "Este resultado intercambia los campos al multiplicar la severidad por ocho y sumar la instalación.",
      "Es el valor parcial antes de sumar la severidad."
    ],
    "explanation": "PRI se calcula multiplicando la instalación por ocho y sumando la severidad. Así se obtiene 128 más 4.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5424 (Syslog), apartado 6.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5424.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q41",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "Un cliente DHCPv4 obtiene una concesión de 8 horas. Usando los valores relativos predeterminados y sin variación aleatoria, ¿cuándo vencen T1 y T2 desde el inicio?",
    "options": [
      "A las 6 y 7 horas",
      "A las 4 y 8 horas",
      "A las 4 y 7 horas",
      "A las 2 y 6 horas"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La renovación inicial usa el 50 % y no el 75 % de la duración.",
      "T2 comienza antes de que expire la concesión completa.",
      "",
      "Estas cifras resultarían de usar un cuarto y tres cuartos."
    ],
    "explanation": "T1 vale la mitad de la duración y T2 siete octavos de la concesión.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 2131 (DHCP), apartado 4.4.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q42",
    "topicId": "B4-T04",
    "blockId": "IV",
    "statement": "El contador de octetos entrantes ifHCInOctets aumenta en 150.000.000 durante 12 segundos sin reinicios. En unidades decimales, ¿qué caudal medio de entrada representa?",
    "options": [
      "150 Mbit/s",
      "1.200 Mbit/s",
      "12,5 Mbit/s",
      "100 Mbit/s"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Toma el incremento de octetos como si ya fuese una tasa por segundo.",
      "Se convirtió a bits, pero falta dividir entre los doce segundos.",
      "Es el valor numérico en megabytes por segundo y falta multiplicar por ocho.",
      ""
    ],
    "explanation": "La diferencia equivale a 1.200 millones de bits. Al dividir por doce se obtienen cien millones de bits por segundo.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 2863 (MIB de interfaces), objetos ifHCInOctets e ifHCOutOctets",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2863.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q31",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "En el marco NIST CSF 2.0, ¿qué función trata específicamente la estrategia, las responsabilidades y las políticas de gestión del riesgo de ciberseguridad?",
    "options": [
      "Recuperar (Recover)",
      "Gobernar (Govern)",
      "Responder (Respond)",
      "Detectar (Detect)"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Persigue restablecer las capacidades y servicios afectados.",
      "",
      "Comprende la actuación ante incidentes ya detectados.",
      "Se orienta a descubrir y analizar posibles incidentes."
    ],
    "explanation": "Esta función establece cómo se dirige, comunica y supervisa la gestión del riesgo de la organización.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST CSF 2.0, marco de ciberseguridad, funciones del núcleo",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q32",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un centro de datos tiene tuberías próximas al equipamiento. ¿Qué medida facilita cortar rápidamente el suministro ante una fuga?",
    "options": [
      "Válvulas de corte accesibles e identificadas",
      "Un grupo electrógeno con arranque automático",
      "Sensores de temperatura del pasillo frío",
      "Bandejas separadas para cables de red y potencia"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Su finalidad es recuperar el suministro eléctrico.",
      "Informan de condiciones térmicas y no aíslan el suministro de agua.",
      "Mejoran el tendido y no permiten detener una fuga."
    ],
    "explanation": "El control de daños por agua incluye medios de aislamiento conocidos y disponibles para el personal autorizado.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control PE-15",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q33",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Finaliza el contrato de un técnico externo y deja de tener una relación autorizada con el organismo. ¿Qué actuación sobre su cuenta evita que conserve acceso?",
    "options": [
      "Guardar la cuenta en otra unidad organizativa sin cambiar permisos",
      "Deshabilitar la cuenta al finalizar la autorización",
      "Ampliar la caducidad de la contraseña del técnico",
      "Cambiar la descripción de la cuenta en el directorio"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El traslado descrito no retira la capacidad de acceso.",
      "",
      "La ampliación prolonga el uso de una credencial innecesaria.",
      "Modificar el texto descriptivo no afecta a la autenticación."
    ],
    "explanation": "La gestión del ciclo de cuentas retira el acceso de quien ya no cumple las condiciones de uso.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AC-2",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q34",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un certificado X.509 debe recoger varios nombres DNS del mismo servicio. ¿Qué extensión contempla entradas del tipo dNSName?",
    "options": [
      "Certificate Policies",
      "Extended Key Usage",
      "Subject Alternative Name",
      "Authority Key Identifier"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Identifica las políticas bajo las que se expidió el certificado.",
      "Delimita propósitos de uso como autenticación de servidor o cliente.",
      "",
      "Ayuda a identificar la clave de la autoridad emisora."
    ],
    "explanation": "La extensión admite identidades alternativas como nombres DNS y direcciones IP.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5280 (Certificados X.509 y listas de revocación), apartado 4.2.1.6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5280.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q35",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Dos servidores de sedes con husos distintos envían sucesos al mismo gestor. ¿Qué medida permite reconstruir la cronología sin confundir las horas locales?",
    "options": [
      "Sustituir la hora del suceso por la de lectura del informe",
      "Registrar tiempos en UTC o con su desplazamiento respecto de UTC",
      "Conservar únicamente la hora local de cada mensaje",
      "Ordenar los eventos por el nombre del servidor"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El retardo hasta la lectura altera la cronología de lo ocurrido.",
      "",
      "La misma hora de reloj puede corresponder a instantes diferentes en cada sede.",
      "El identificador del servidor no codifica el orden temporal."
    ],
    "explanation": "Las marcas que identifican el huso o emplean UTC permiten comparar instantes de fuentes diferentes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AU-8",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q36",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "¿Qué medida reduce específicamente el riesgo de que un único corte físico del tendido deje sin alimentación ambas acometidas redundantes del CPD?",
    "options": [
      "Aumentar la sección de los dos cables en la misma bandeja",
      "Duplicar las tomas de cada armario sobre el mismo alimentador",
      "Etiquetar con el mismo código las dos acometidas de entrada",
      "Trazar los alimentadores por recorridos físicamente separados"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La sección afecta a la capacidad eléctrica, pero ambos cables siguen compartiendo el riesgo.",
      "El alimentador continuaría siendo un punto de fallo compartido.",
      "Las etiquetas no crean independencia física entre tendidos.",
      ""
    ],
    "explanation": "La diversidad física evita que una rotura localizada del trazado común inutilice los dos caminos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control PE-9",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q37",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Tras controlar un incidente, el equipo ha eliminado la causa técnica y debe volver a prestar el servicio de forma verificada. ¿Qué actividad de la gestión del incidente realiza?",
    "options": [
      "Recuperación",
      "Preparación",
      "Detección",
      "Contención"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Agrupa actividades previas como establecer capacidades y procedimientos.",
      "Consiste en identificar indicios y reconocer el incidente.",
      "Busca limitar la propagación y el alcance mientras se controla el problema."
    ],
    "explanation": "Se restablecen las funciones afectadas y se comprueba que el servicio vuelve a operar en condiciones adecuadas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control IR-4",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q38",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "En la extensión Key Usage de un certificado X.509, ¿qué bit se reserva a la verificación de firmas de certificados emitidos por una autoridad certificadora?",
    "options": [
      "keyEncipherment",
      "dataEncipherment",
      "keyCertSign",
      "cRLSign"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Está destinado al transporte de claves mediante cifrado.",
      "Se refiere al cifrado directo de datos de usuario.",
      "",
      "Se refiere a las firmas de listas de certificados revocados."
    ],
    "explanation": "Indica el uso de la clave pública para comprobar firmas de certificados de clave pública.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5280 (Certificados X.509 y listas de revocación), apartado 4.2.1.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5280.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q39",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un organismo quiere poder interrumpir una sesión de mantenimiento remoto si desaparece la autorización. ¿Qué capacidad responde de manera más directa a esta exigencia?",
    "options": [
      "Desconectar o deshabilitar el acceso remoto desde el organismo",
      "Mostrar el identificador de la sesión en el inventario",
      "Exigir un informe técnico después del mantenimiento",
      "Avisar al usuario cuando termine la jornada de trabajo"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El inventario permite identificar la sesión pero no terminarla.",
      "El informe retrospectivo no interrumpe una sesión en curso.",
      "Un aviso por sí solo deja la conexión bajo control del operador remoto."
    ],
    "explanation": "El control del acceso remoto incluye la capacidad de terminar o impedir la conexión dentro del tiempo establecido.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AC-17, acceso remoto",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q40",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un certificado de CA intermedia válido contiene Basic Constraints con cA=TRUE y pathLenConstraint=0. ¿Qué limita ese cero en una ruta válida?",
    "options": [
      "El número total de certificados finales que puede emitir",
      "El número de días restantes de validez del certificado",
      "La presencia posterior de otras CA intermedias no autoemitidas",
      "La cantidad de nombres alternativos que admite el certificado"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La restricción controla profundidad de ruta y no el volumen de emisiones.",
      "Las fechas de validez se encuentran en otro campo del certificado.",
      "",
      "Los nombres se expresan mediante Subject Alternative Name y no por la profundidad."
    ],
    "explanation": "El límite cuenta certificados intermedios de CA no autoemitidos que pueden seguir en la ruta y no impide un certificado final.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5280 (Certificados X.509 y listas de revocación), apartado 4.2.1.9",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5280.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q41",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Una persona administra el servicio auditado. Se quiere evitar que ese mismo privilegio permita alterar sus registros. ¿Qué diseño aplica mejor la separación de acceso?",
    "options": [
      "Dar al administrador del servicio permisos de edición en ambas copias",
      "Guardar los registros locales bajo una carpeta de nombre variable",
      "Reducir el nivel de detalle de los registros del sistema",
      "Guardar los registros en un sistema con administración independiente"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La duplicación pierde valor frente a alteraciones si el mismo rol puede editar ambas copias.",
      "La ruta variable no restringe las operaciones que permite el privilegio.",
      "Recoger menos campos no impide modificar la información que se conserva.",
      ""
    ],
    "explanation": "Una administración separada impide que el permiso de gestión del servicio conceda también control de la evidencia.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AU-9, protección de información de auditoría",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q42",
    "topicId": "B4-T05",
    "blockId": "IV",
    "statement": "Un responsable quiere verificar la integridad de una copia y la fiabilidad del soporte antes de un simulacro de continuidad. ¿Qué actuación aporta evidencia directa de ambas?",
    "options": [
      "Verificar que el soporte figura en el inventario del almacén",
      "Comparar el número de contratos de almacenamiento vigentes",
      "Comprobar que la tarea tiene un horario semanal configurado",
      "Leer una muestra del soporte y contrastarla con valores de integridad fiables"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Conocer la ubicación de la copia no permite comprobar su contenido.",
      "La documentación contractual no prueba la legibilidad física de la copia.",
      "La programación no demuestra que los datos almacenados sean correctos.",
      ""
    ],
    "explanation": "La lectura comprueba la recuperación de los datos seleccionados y su contraste permite detectar cambios en ellos.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control CP-9, comprobación de copias",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q31",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Una pareja de terminales puede enviar información en ambas direcciones, pero se turna porque solo uno puede transmitir en cada instante. ¿Cuál es el modo de interacción?",
    "options": [
      "Símplex",
      "Dúplex completo",
      "Difusión múltiple",
      "Semidúplex"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La transmisión estaría limitada a una sola dirección.",
      "Los extremos podrían emitir simultáneamente en sentidos opuestos.",
      "Describe el conjunto de receptores y no la alternancia entre sentidos.",
      ""
    ],
    "explanation": "Ambos extremos transmiten y reciben en momentos alternos.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "UIT-T X.200 / ISO 7498-1, modelo de referencia OSI, apartado 7.3.1.3",
    "sourceUrl": "https://www.itu.int/rec/dologin_pub.asp?id=T-REC-X.200-199407-I%21%21PDF-S&lang=e&type=items",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q32",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "¿Qué magnitud distingue los canales que viajan a la vez por una misma fibra en un sistema DWDM?",
    "options": [
      "La dirección física de cada estación",
      "El instante reservado en cada trama",
      "La longitud de onda óptica",
      "El número de secuencia de los paquetes"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Una dirección identifica un extremo lógico del enlace y no una portadora óptica.",
      "Separar turnos temporales es la base de la multiplexación por tiempo.",
      "",
      "El orden de los paquetes no separa señales ópticas simultáneas."
    ],
    "explanation": "DWDM multiplexa portadoras ópticas distintas sobre la misma fibra siguiendo una rejilla de frecuencias.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "UIT-T G.694.1, rejilla de frecuencias para DWDM, alcance",
    "sourceUrl": "https://www.itu.int/ITU-T/recommendations/rec.aspx?id=14498",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q33",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En una ficha técnica se exige una fibra conforme a UIT-T G.652. ¿Qué clase de medio se está especificando?",
    "options": [
      "Fibra óptica monomodo",
      "Par de cobre de categoría 6A",
      "Cable coaxial de 75 ohmios",
      "Fibra óptica multimodo de índice gradual"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La categoría indicada describe un medio metálico de pares trenzados.",
      "La impedancia del coaxial no caracteriza esta recomendación óptica.",
      "Su propagación en varios modos no corresponde al tipo G.652."
    ],
    "explanation": "La recomendación describe características de fibras y cables ópticos monomodo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "UIT-T G.652 (08/2024), fibras monomodo, ámbito de la recomendación G.652",
    "sourceUrl": "https://www.itu.int/epublications/publication/itu-t-g-652-2024-08-characteristics-of-a-single-mode-optical-fibre-and-cable/es",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q34",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En Wi-Fi 6, ¿qué mecanismo permite asignar subconjuntos de subportadoras a distintas estaciones dentro de una misma transmisión multiusuario?",
    "options": [
      "TWT",
      "OFDMA",
      "MU-MIMO",
      "DFS"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Programa períodos de actividad de las estaciones para gestionar la energía.",
      "",
      "Separa transmisiones por flujos espaciales, no por el reparto descrito de subportadoras.",
      "Selecciona frecuencias dinámicamente para evitar interferencias con sistemas protegidos."
    ],
    "explanation": "El acceso por división ortogonal de frecuencia reparte unidades de recursos entre estaciones.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9913, redes IEEE 802.11ax, acceso múltiple en Wi-Fi 6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9913.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q35",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "¿Qué función de IEEE 802.11be permite que un mismo dispositivo multienlace opere sobre varios enlaces wifi coordinados?",
    "options": [
      "WMM",
      "WPS",
      "WPA3",
      "MLO"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Prioriza clases de tráfico para proporcionar calidad de servicio.",
      "Simplifica la incorporación de un equipo a una red compatible.",
      "Es un conjunto de mecanismos de seguridad de redes inalámbricas.",
      ""
    ],
    "explanation": "Multi-Link Operation coordina varios enlaces entre dispositivos compatibles con esta función.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.11, mejoras de 802.11ax y 802.11be, Multi-Link Operation",
    "sourceUrl": "https://www.ieee802.org/1/files/public/docs2022/liaison-80211-TSNsupport_1222.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q36",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Una llamada de voz usa PCM G.711 con 8.000 muestras por segundo de 8 bits, un canal y sin contar cabeceras. ¿Qué caudal genera?",
    "options": [
      "8 kbit/s",
      "64 kbit/s",
      "128 kbit/s",
      "32 kbit/s"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Cuenta las muestras como si cada una ocupase un bit.",
      "",
      "Resultaría de duplicar el número de canales o los bits por muestra.",
      "Corresponde a cuatro bits por muestra a esa frecuencia."
    ],
    "explanation": "El producto de 8.000 muestras por 8 bits da 64.000 bits cada segundo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3551 (Perfiles de audio y vídeo RTP), apartado 4.5.14, PCMA y PCMU",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3551.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q37",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Una interfaz transmite un bloque de 1.500 bytes a 100 Mbit/s. Despreciando sobrecarga, ¿cuál es el tiempo de serialización del bloque?",
    "options": [
      "1.200 microsegundos",
      "15 microsegundos",
      "120 microsegundos",
      "12 microsegundos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Correspondería a un enlace de 10 Mbit/s.",
      "Se ha dividido el número de bytes por una velocidad expresada en bits.",
      "",
      "Exigiría una velocidad diez veces superior a la indicada."
    ],
    "explanation": "Se dividen 12.000 bits entre 100 millones de bits por segundo, lo que da 0,00012 segundos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5136 (Capacidad de redes), capacidad de enlace",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5136.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q38",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En un enlace óptico de 300 km, la señal se propaga a 200.000 km/s. ¿Qué retardo introduce solo la propagación en un sentido?",
    "options": [
      "3 ms",
      "0,15 ms",
      "15 ms",
      "1,5 ms"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es la propagación de ida y vuelta por el mismo recorrido.",
      "Ese valor corresponde a treinta kilómetros a la velocidad indicada.",
      "Resultaría de recorrer tres mil kilómetros en las mismas condiciones.",
      ""
    ],
    "explanation": "El tiempo es la distancia dividida por la velocidad. Los 0,0015 segundos equivalen a 1,5 ms.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 7679 (Retardo unidireccional IP), métrica de retardo unidireccional",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7679.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q39",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Una red wifi usa categorías de acceso EDCA. ¿Cuál se asocia nominalmente al tráfico de voz?",
    "options": [
      "AC_VO",
      "AC_BK",
      "AC_BE",
      "AC_VI"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Background está destinada a tráfico de fondo.",
      "Best Effort se utiliza para tráfico ordinario sin esa prioridad específica.",
      "La categoría Video identifica tráfico de vídeo."
    ],
    "explanation": "La categoría Voice está destinada a tráfico sensible al retardo como la voz interactiva.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8325 (Mapeo de Diffserv a IEEE 802.11), categorías de acceso IEEE 802.11",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8325.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q40",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Un trayecto unidireccional recorre enlaces consecutivos de 1 Gbit/s, 250 Mbit/s y 400 Mbit/s. Sin otro tráfico ni sobrecarga, ¿qué caudal sostenido máximo permite el cuello de botella?",
    "options": [
      "250 Mbit/s",
      "400 Mbit/s",
      "550 Mbit/s",
      "1.650 Mbit/s"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El enlace de salida puede transmitir a esa tasa, pero el anterior no puede alimentarlo a ese ritmo.",
      "El promedio de las capacidades no representa el límite de un trayecto en serie.",
      "La suma sería relevante para recursos paralelos y no para estos enlaces consecutivos."
    ],
    "explanation": "El enlace de menor capacidad impone el máximo de flujo sostenido del trayecto en serie.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 5136 (Capacidad de redes), capacidad de un trayecto",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5136.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q41",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "Un receptor adelanta su reloj 4 ms respecto al del emisor. Al restar la marca de salida de la de llegada se obtienen 19 ms. Suponiendo un desfase constante, ¿cuál es el retardo real unidireccional?",
    "options": [
      "19 ms",
      "15 ms",
      "23 ms",
      "7,5 ms"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Aceptar la diferencia sin corrección supone que los relojes están sincronizados.",
      "",
      "Sumar el desfase duplicaría el error positivo introducido por el receptor.",
      "Se ha dividido entre dos una medición que ya corresponde a un único sentido."
    ],
    "explanation": "El adelanto del receptor añade cuatro milisegundos a la medición y se resta de los diecinueve observados.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 7679 (Retardo unidireccional IP), errores de sincronización de relojes",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7679.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q42",
    "topicId": "B4-T06",
    "blockId": "IV",
    "statement": "En una medición de variación del retardo IP se resta el retardo del primer paquete al del segundo. Si tardan 32 ms y 25 ms respectivamente, ¿qué resultado con signo se obtiene?",
    "options": [
      "57 ms",
      "Más 7 ms",
      "Menos 7 ms",
      "28,5 ms"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La suma no mide la variación entre los paquetes.",
      "Es la magnitud absoluta o el resultado de invertir la resta.",
      "",
      "Se ha calculado la media aritmética de los dos retardos."
    ],
    "explanation": "El segundo paquete tarda siete milisegundos menos y la diferencia solicitada es 25 menos 32.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3393 (Variación del retardo IP), apartado 2, diferencia de retardos",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3393.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q31",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En el modelo OSI, ¿qué capa se ocupa de negociar una sintaxis de transferencia para representar la información intercambiada?",
    "options": [
      "Enlace de datos",
      "Sesión",
      "Transporte",
      "Presentación"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se encarga de la transferencia de tramas entre extremos de un enlace.",
      "Organiza el diálogo y su sincronización entre entidades de presentación.",
      "Ofrece la transferencia de datos extremo a extremo a las entidades de sesión.",
      ""
    ],
    "explanation": "La capa de presentación aborda la representación de la información y las transformaciones entre sintaxis.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "UIT-T X.200 / ISO 7498-1, modelo de referencia OSI, apartado 7.2",
    "sourceUrl": "https://www.itu.int/rec/dologin_pub.asp?id=T-REC-X.200-199407-I%21%21PDF-S&lang=e&type=items",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q32",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En la cabecera base de IPv6, ¿qué campo se reduce en cada nodo que reenvía el paquete para limitar su recorrido?",
    "options": [
      "Next Header",
      "Hop Limit",
      "Flow Label",
      "Traffic Class"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Indica el tipo de cabecera que viene a continuación.",
      "",
      "Identifica paquetes que pertenecen a un mismo flujo.",
      "Permite distinguir clases de tráfico y no cuenta saltos."
    ],
    "explanation": "Cada nodo de reenvío reduce el límite de saltos y descarta el paquete cuando se agota.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8200 (IPv6), apartado 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8200.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q33",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "¿Qué dirección IPv6 se utiliza para que un nodo se envíe un paquete a sí mismo mediante la interfaz de bucle local?",
    "options": [
      "fe80::1",
      "::",
      "ff02::1",
      "::1"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es una posible dirección unicast de ámbito de enlace y no el bucle local reservado.",
      "Es la dirección no especificada, por ejemplo, antes de disponer de dirección propia.",
      "Selecciona todos los nodos del enlace mediante multidifusión.",
      ""
    ],
    "explanation": "El bucle local se representa con 127 bits a cero y el último bit a uno.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4291 (Arquitectura de direcciones IPv6), apartado 2.5.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4291.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q34",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "¿Qué mensaje ICMPv6 envían los enrutadores para anunciar su presencia, prefijos y otros parámetros de configuración al enlace?",
    "options": [
      "Neighbor Solicitation",
      "Router Advertisement",
      "Router Solicitation",
      "Neighbor Advertisement"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se utiliza para averiguar información de un vecino o comprobar su accesibilidad.",
      "",
      "Lo envía un nodo para provocar un anuncio de enrutador.",
      "Ofrece información de un vecino concreto y responde a solicitudes de vecino."
    ],
    "explanation": "Los anuncios de enrutador comunican a los nodos los parámetros de red y la disponibilidad de enrutadores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4861 (Descubrimiento de vecinos), apartado 4.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4861.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q35",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Un datagrama UDP ordinario sobre IPv4 lleva 24 octetos de datos de aplicación. ¿Qué valor contiene el campo Length de UDP?",
    "options": [
      "44 octetos",
      "24 octetos",
      "32 octetos",
      "52 octetos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se sumó una cabecera IPv4 mínima en lugar de la cabecera UDP.",
      "Se ha contado la carga y omitido la cabecera de transporte.",
      "",
      "Es el tamaño total con ambas cabeceras si IPv4 no lleva opciones."
    ],
    "explanation": "El campo incluye la cabecera UDP de ocho octetos y los veinticuatro de datos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 768 (UDP), formato de cabecera UDP",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc768.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q36",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En una cabecera IPv4, el campo IHL tiene valor 7. ¿Qué longitud ocupa esa cabecera, incluidas las opciones?",
    "options": [
      "28 octetos",
      "7 octetos",
      "20 octetos",
      "56 octetos"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El valor numérico del campo no está expresado en octetos.",
      "Corresponde al valor mínimo de IHL, que es cinco.",
      "Considera erróneamente que cada palabra contiene ocho octetos."
    ],
    "explanation": "IHL cuenta palabras de 32 bits. Siete palabras multiplicadas por cuatro octetos dan veintiocho.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 791 (IPv4), apartado 3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc791.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q37",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "¿Qué único prefijo IPv4 representa exactamente la unión de 192.0.2.0/26 y 192.0.2.64/26?",
    "options": [
      "192.0.2.0/25",
      "192.0.2.128/25",
      "192.0.2.0/27",
      "192.0.2.0/24"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Agrupa la mitad superior del último octeto, ajena al intervalo.",
      "Solo cubre las primeras 32 direcciones de la primera red.",
      "Incluye también las direcciones de .128 a .255."
    ],
    "explanation": "Son dos rangos contiguos y alineados de 64 direcciones que cubren desde .0 hasta .127.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4632 (CIDR), notación de prefijos y agregación",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4632.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q38",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Un receptor TCP espera el octeto 1.001 y recibe en orden 400 octetos desde ese número, sin SYN ni FIN. Si envía un ACK acumulativo al terminar, ¿qué número anuncia?",
    "options": [
      "1.402",
      "1.400",
      "1.401",
      "400"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se ha contado una posición extra que no ocupa esta carga de datos.",
      "Se confunde el último octeto recibido con el siguiente pendiente.",
      "",
      "La longitud del segmento no sustituye al número acumulativo de secuencia."
    ],
    "explanation": "El último octeto recibido es el 1.400 y el ACK señala el siguiente esperado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9293 (TCP), apartado 3.4, números de secuencia",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q39",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Un encaminador IPv6 no puede reenviar un paquete porque supera la MTU del siguiente enlace. ¿Qué comportamiento especifica IPv6 para ese caso ordinario?",
    "options": [
      "Cambiar el paquete a IPv4 para fragmentarlo",
      "Descartarlo y enviar ICMPv6 Packet Too Big al origen",
      "Fragmentarlo directamente en el encaminador",
      "Enviar un Router Advertisement al destino"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La conversión de protocolo no constituye el mecanismo general de control de MTU.",
      "",
      "Los enrutadores intermedios de IPv6 no insertan fragmentos para resolver este problema.",
      "Un anuncio de enrutador no comunica este error concreto al origen."
    ],
    "explanation": "El origen debe ajustar el tamaño y es el único que puede realizar la fragmentación IPv6.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8200 (IPv6), apartado 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8200.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q40",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "En un enlace IPv4 punto a punto con soporte de RFC 3021 se usa el prefijo 192.0.2.8/31. ¿Qué direcciones se asignan a los extremos?",
    "options": [
      "192.0.2.8 y 192.0.2.9",
      "192.0.2.7 y 192.0.2.8",
      "192.0.2.8 y 192.0.2.11",
      "192.0.2.9 y 192.0.2.10"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La dirección .7 está en el par inmediatamente anterior.",
      "La dirección .11 queda fuera del par cuyo primer valor es .8.",
      "La dirección .10 pertenece al siguiente prefijo /31."
    ],
    "explanation": "En este enlace especial ambas combinaciones del bit de host se interpretan como direcciones de los extremos.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3021 (Enlaces de 31 bits en IPv4), apartado 2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3021.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q41",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Un router solicita por DHCPv6 un prefijo que después repartirá entre enlaces interiores. ¿Qué opción agrupa los prefijos delegados en la asociación de identidad?",
    "options": [
      "IA_NA",
      "IAADDR",
      "IA_PD",
      "ORO"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Agrupa direcciones no temporales y no un conjunto de prefijos delegados.",
      "Contiene una dirección IPv6 individual y sus períodos de vigencia.",
      "",
      "Enumera opciones de configuración que el cliente desea solicitar."
    ],
    "explanation": "La asociación para delegación de prefijos se usa para administrar prefijos concedidos al router solicitante.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9915 (DHCPv6), asociaciones de identidad para delegación de prefijos",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9915.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q42",
    "topicId": "B4-T07",
    "blockId": "IV",
    "statement": "Un fragmento IPv4 tiene Fragment Offset igual a 185. ¿En qué desplazamiento de la carga del datagrama original empieza su primer byte, contando desde cero?",
    "options": [
      "740 bytes",
      "185 bytes",
      "1.500 bytes",
      "1.480 bytes"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El factor cuatro se utiliza en IHL, no en el desplazamiento del fragmento.",
      "Usa el valor bruto como si la unidad ya fuese un byte.",
      "Se ha añadido indebidamente una cabecera mínima de veinte bytes al desplazamiento de datos.",
      ""
    ],
    "explanation": "El campo se expresa en unidades de ocho octetos y 185 por ocho equivale a 1.480.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 791 (IPv4), apartado 3.1, Fragment Offset",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc791.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q31",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "¿Qué tipo de registro DNS contiene directamente la dirección IPv6 de un servidor web?",
    "options": [
      "A",
      "NS",
      "AAAA",
      "PTR"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese tipo de registro almacena una dirección IPv4.",
      "Designa un servidor de nombres autoritativo para una zona.",
      "",
      "Apunta a un nombre de dominio y suele usarse en la resolución inversa."
    ],
    "explanation": "Los datos de un registro AAAA representan una dirección IPv6 de 128 bits.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3596 (DNS para IPv6), apartado 2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3596.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q32",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Se desea que el nombre alternativo ayuda.example apunte al nombre canónico soporte.example. ¿Qué registro DNS expresa ese alias?",
    "options": [
      "CNAME",
      "MX",
      "SOA",
      "TXT"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Asocia un dominio con el servidor que acepta su correo.",
      "Contiene los datos de autoridad y parámetros de una zona.",
      "Almacena texto y no define el alias que sigue el resolutor."
    ],
    "explanation": "Un registro CNAME vincula el alias con el nombre canónico de otro nodo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 1035 (Mensajes DNS), apartado 3.3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1035.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q33",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "¿Sobre qué protocolo de transporte se establece una conexión HTTP/3?",
    "options": [
      "QUIC",
      "SCTP",
      "TCP",
      "DCCP"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Este protocolo ofrece multistreaming pero no es el transporte definido para HTTP/3.",
      "Es el transporte habitual de HTTP/1.1 y HTTP/2 sobre Internet.",
      "Controla la congestión de datagramas y no proporciona los flujos QUIC requeridos."
    ],
    "explanation": "HTTP/3 utiliza flujos QUIC y estos se transportan mediante datagramas UDP.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9114 (HTTP/3), apartados 2 y 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9114.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q34",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Se quiere conocer la información de cabecera asociada a una lectura HTTP sin transferir el cuerpo de la representación. ¿Qué método está destinado a ello?",
    "options": [
      "CONNECT",
      "HEAD",
      "TRACE",
      "OPTIONS"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se utiliza para establecer un túnel a través de un intermediario.",
      "",
      "Solicita una devolución de diagnóstico de la petición.",
      "Consulta las opciones de comunicación que ofrece el recurso o servidor."
    ],
    "explanation": "Solicita una respuesta equivalente a GET en sus metadatos aplicables, sin el contenido de la representación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 9.3.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q35",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "¿Qué directiva de respuesta HTTP indica a las cachés, incluidas las privadas, que no deben almacenar esa respuesta?",
    "options": [
      "no-cache",
      "no-store",
      "must-revalidate",
      "private"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Permite almacenarla y exige validarla antes de reutilizarla sin las excepciones de campos.",
      "",
      "Exige validar la respuesta una vez que pierde frescura y permite almacenarla.",
      "Impide el almacenamiento en cachés compartidas, pero lo permite en una privada."
    ],
    "explanation": "La directiva impide que una caché conforme conserve la respuesta para utilizarla después.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9111 (Caché HTTP), apartado 5.2.2.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q36",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Después de aceptar un POST, el servidor quiere remitir al navegador a otra URI para que recupere mediante GET una página de confirmación. ¿Qué código define expresamente esa semántica de consulta posterior?",
    "options": [
      "308 Permanent Redirect",
      "307 Temporary Redirect",
      "304 Not Modified",
      "303 See Other"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "También preserva el método al indicar una nueva ubicación permanente.",
      "La redirección temporal conserva el método y repetiría el POST.",
      "Es una respuesta de validación condicional y no ordena consultar otra URI.",
      ""
    ],
    "explanation": "La nueva ubicación identifica otro recurso que puede recuperarse mediante una petición de lectura.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.4.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q37",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Una API reconoce el recurso y el método, pero rechaza el cuerpo enviado con un tipo de medio que no admite. ¿Qué respuesta HTTP específica corresponde?",
    "options": [
      "413 Content Too Large",
      "405 Method Not Allowed",
      "406 Not Acceptable",
      "415 Unsupported Media Type"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La petición se rechazaría por tamaño y no por su tipo de medio.",
      "El supuesto indica que el método sí está permitido.",
      "Se refiere a las representaciones disponibles frente a las preferencias del cliente para la respuesta.",
      ""
    ],
    "explanation": "La causa se encuentra en el formato del contenido de la petición y no en el de la respuesta solicitada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.5.16",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q38",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Al acceder por HTTP a https://ejemplo.test/guia?idioma=es#plazos, ¿qué componente procesa el cliente al identificar una sección y excluye del destino enviado al servidor?",
    "options": [
      "La ruta /guia",
      "La consulta idioma=es",
      "El fragmento #plazos",
      "El nombre ejemplo.test"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La ruta identifica el recurso solicitado al servidor.",
      "La consulta forma parte del destino de la petición de este recurso.",
      "",
      "La autoridad interviene en la selección del servidor de destino."
    ],
    "explanation": "La referencia de fragmento se separa antes de recuperar el recurso y se interpreta en el cliente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3986 (Sintaxis genérica de URI), apartado 3.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3986.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q39",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Un servidor entrega contenido diferente según Accept-Language. ¿Qué cabecera de respuesta informa de ese criterio a las cachés para seleccionar la variante?",
    "options": [
      "Content-Language",
      "Content-Location",
      "Vary",
      "Retry-After"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Describe el idioma de la representación, sin definir por sí mismo la clave de selección de la caché.",
      "Identifica una URI asociada a la representación enviada.",
      "",
      "Señala cuánto conviene esperar para volver a realizar una petición."
    ],
    "explanation": "Al incluir Accept-Language en Vary se indica qué campo de petición influye en la elección de la respuesta.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 12.5.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q40",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Una respuesta en caché compartida incluye Cache-Control con max-age=600 y s-maxage=120. Sin otras directivas, ¿qué vida de frescura utiliza la caché compartida?",
    "options": [
      "480 segundos",
      "720 segundos",
      "600 segundos",
      "120 segundos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Tampoco se calcula una diferencia entre los valores de ambas directivas.",
      "Las directivas afectan a ámbitos distintos y sus períodos no se suman.",
      "Es la referencia de max-age para una caché privada en este caso.",
      ""
    ],
    "explanation": "Para una caché compartida s-maxage tiene prioridad sobre max-age al determinar la vida de frescura.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9111 (Caché HTTP), apartado 4.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q41",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Se atiende con 206 una petición Range con valor bytes=100-199 sobre un archivo de 500 bytes. Sin transformaciones, ¿cuántos bytes de la representación se devuelven?",
    "options": [
      "99 bytes",
      "100 bytes",
      "400 bytes",
      "199 bytes"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Restar los extremos sin sumar uno omite el último byte del intervalo.",
      "",
      "Ese sería el tramo desde el byte 100 hasta el final del archivo.",
      "El número de la última posición no equivale al tamaño del rango."
    ],
    "explanation": "Los dos extremos se incluyen y la longitud es 199 menos 100 más uno.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartados 14.1.2 y 15.3.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q42",
    "topicId": "B4-T08",
    "blockId": "IV",
    "statement": "Un navegador mantiene varias peticiones concurrentes dentro de una conexión HTTP/2. ¿Cómo distingue el protocolo las tramas pertenecientes a cada intercambio?",
    "options": [
      "Por el identificador de flujo de la trama",
      "Por un puerto TCP de origen distinto para cada petición",
      "Por el número de registro DNS del servidor",
      "Por una conexión TLS nueva para cada cabecera"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Los intercambios descritos comparten la conexión de transporte.",
      "La resolución de nombres no etiqueta las tramas HTTP/2.",
      "La multiplexación se realiza dentro de una conexión ya establecida."
    ],
    "explanation": "HTTP/2 multiplexa flujos identificados en la misma conexión, lo que permite intercalar sus tramas.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9113 (HTTP/2), apartado 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9113.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q31",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Una política perimetral permite los flujos aprobados expresamente y bloquea el resto. ¿Qué criterio aplica?",
    "options": [
      "Balanceo de carga",
      "Permiso por defecto",
      "Traducción de direcciones",
      "Denegación por defecto"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Distribuye conexiones entre recursos compatibles y no define qué hacer con tráfico sin regla.",
      "Se admitirían los flujos que no estuvieran expresamente prohibidos.",
      "Cambia direcciones de red sin fijar por sí misma una política de autorización.",
      ""
    ],
    "explanation": "El tráfico que no encaja en una autorización explícita se rechaza como regla general.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control SC-7(5)",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q32",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Dos sedes unen sus redes mediante un túnel VPN terminado en un dispositivo de seguridad de cada sede. ¿Qué arquitectura describe el caso?",
    "options": [
      "De pasarela a pasarela",
      "De equipo a pasarela",
      "De aplicación a navegador mediante un proxy web",
      "De equipo a equipo"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Un extremo sería el equipo de un usuario que accede a una red remota.",
      "Esa alternativa se limita a una aplicación y no une las dos redes descritas.",
      "La protección se establecería directamente entre los dos equipos finales."
    ],
    "explanation": "Los dos extremos que mantienen la VPN son los dispositivos que representan cada red.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-77 Rev. 1, VPN IPsec, arquitecturas de VPN IPsec",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q33",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "La política pide finalizar automáticamente una sesión remota al vencer el intervalo permitido, en vez de dejarla abierta bajo una pantalla bloqueada. ¿Qué control se aplica?",
    "options": [
      "Control del número de sesiones concurrentes",
      "Terminación de sesión",
      "Caducidad de la contraseña",
      "Bloqueo de dispositivo"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Restringe la cantidad de sesiones y no establece su final por tiempo.",
      "",
      "Limita la vigencia de la credencial y no necesariamente la de una sesión iniciada.",
      "Oculta la sesión y exige volver a autenticarse, pero puede conservarla abierta."
    ],
    "explanation": "Al terminar la sesión se da por concluida la conexión lógica bajo las condiciones fijadas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control AC-12",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q34",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "¿Qué componente de seguridad recibe una conexión de cliente y establece otra hacia el servidor para mediar en un protocolo de aplicación?",
    "options": [
      "Una pasarela proxy de aplicación",
      "Un puente Ethernet transparente",
      "Un repetidor físico de señal",
      "Un filtro de paquetes sin estado"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Reenvía tramas a partir de direcciones de enlace sin terminar sesiones de aplicación.",
      "Regenera una señal y no interpreta conexiones de cliente y servidor.",
      "Decide sobre paquetes individuales sin actuar como extremo de dos sesiones de aplicación."
    ],
    "explanation": "El proxy se interpone como extremo de las dos conexiones y puede aplicar reglas de aplicación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, tipos de tecnología de cortafuegos",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q35",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En una política IPsec, ¿qué acción exige que el tráfico seleccionado reciba el tratamiento de seguridad IPsec definido?",
    "options": [
      "FORWARD",
      "DISCARD",
      "PROTECT",
      "BYPASS"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Describe una acción general de reenvío, ajena al trío de decisiones de la SPD.",
      "Ordena descartar el tráfico seleccionado.",
      "",
      "Permite procesar ese tráfico sin aplicar protección IPsec."
    ],
    "explanation": "La decisión PROTECT obliga a aplicar los servicios IPsec correspondientes a la política.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4301 (Arquitectura IPsec), apartado 4.4.1, políticas de seguridad",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4301.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q36",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Se revisa la política TLS de un servicio nuevo conforme a las recomendaciones de la RFC 9325. ¿Qué pareja de versiones debe quedar fuera de negociación por obsolescencia?",
    "options": [
      "TLS 1.2 y TLS 1.3",
      "TLS 1.1 y TLS 1.2",
      "TLS 1.0 y TLS 1.1",
      "TLS 1.0 y TLS 1.3"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ambas pertenecen al conjunto de versiones modernas tratado por la recomendación.",
      "Incluye 1.2 en el descarte y deja sin excluir la versión 1.0.",
      "",
      "Confunde la versión más reciente de las citadas con una obsoleta y omite 1.1."
    ],
    "explanation": "La recomendación exige excluir esas dos versiones y contempla el uso de TLS 1.2 y 1.3.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9325 (Recomendaciones de uso de TLS), apartado 3.1.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9325.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q37",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En la arquitectura de confianza cero del NIST, ¿qué componente aplica en el camino de datos la decisión de permitir, supervisar o finalizar la conexión con un recurso?",
    "options": [
      "Sistema de información y gestión de eventos (SIEM)",
      "Punto de aplicación de políticas (PEP)",
      "Motor de políticas (PE)",
      "Administrador de políticas (PA)"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Aporta registros y análisis que pueden alimentar las decisiones de acceso.",
      "",
      "Evalúa la información disponible y decide sobre la concesión del acceso.",
      "Traduce la decisión en instrucciones y coordina el establecimiento del camino."
    ],
    "explanation": "El PEP habilita, supervisa y termina la comunicación entre el sujeto y el recurso según las instrucciones recibidas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-207, arquitectura de confianza cero, apartado 3, componentes lógicos",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q38",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En el establecimiento inicial ordinario de una VPN IKEv2, ¿qué intercambio autentica a las partes y normalmente establece la primera CHILD_SA?",
    "options": [
      "INFORMATIONAL",
      "IKE_SA_INIT",
      "IKE_AUTH",
      "CREATE_CHILD_SA"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se emplea para avisos, eliminaciones y otras comunicaciones de control.",
      "Acuerda parámetros iniciales entre los extremos antes de autenticar sus identidades.",
      "",
      "Sirve para asociaciones adicionales o renovaciones después del establecimiento inicial ordinario."
    ],
    "explanation": "Tras el intercambio inicial, IKE_AUTH proporciona la autenticación y suele negociar la primera asociación hija.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 7296 (IKEv2), apartados 1.2 y 1.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7296.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q39",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Un puesto administrativo permite ejecutar únicamente las aplicaciones incluidas en un catálogo autorizado. Una aplicación nueva aún no ha sido evaluada. ¿Qué resultado corresponde a esta política?",
    "options": [
      "Se permite si no aparece en una lista de programas prohibidos",
      "Se impide su ejecución hasta que sea autorizada",
      "Se ejecuta por tener espacio suficiente en disco",
      "Se instala tras comprobar que tiene un nombre distinto"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Ese sería un modelo de denegación por lista de exclusión.",
      "",
      "La capacidad de almacenamiento no determina la autorización de ejecución.",
      "La novedad del nombre no permite saber si el programa está aprobado."
    ],
    "explanation": "La autorización explícita de software exige que el programa figure entre los permitidos antes de ejecutarse.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, control CM-7 y gestión de software permitido",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q40",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En IPsec un flujo unicast necesita protección con ESP en ambos sentidos entre dos extremos. Sin asociaciones adicionales, ¿cuántas asociaciones de seguridad IPsec unidireccionales se requieren?",
    "options": [
      "Una",
      "Cuatro",
      "Tres",
      "Dos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Una única asociación ESP no cubre los dos sentidos del intercambio.",
      "Serían dos pares de asociaciones, cuando solo se pide un par para ESP.",
      "Se ha contado también la asociación de control IKE, que no forma parte del número de asociaciones de datos solicitado.",
      ""
    ],
    "explanation": "Una asociación de seguridad IPsec es unidireccional y se necesita una en cada sentido para el tráfico descrito.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4301 (Arquitectura IPsec), apartados 4.1 y 4.4.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4301.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q41",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "En la arquitectura NIST SP 800-207, ¿qué dos componentes lógicos forman el punto de decisión de políticas (PDP)?",
    "options": [
      "El motor de políticas y el administrador de políticas",
      "El motor de políticas y el punto de aplicación",
      "El administrador de políticas y el servidor de registros",
      "El punto de aplicación y el directorio de identidades"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El PEP actúa en el acceso al recurso y es distinto del administrador que integra el PDP.",
      "La gestión de registros aporta información, pero no sustituye al motor de decisión.",
      "El directorio es una fuente de información y el PEP ejecuta las decisiones."
    ],
    "explanation": "El motor toma la decisión y el administrador dirige las acciones necesarias para establecer o retirar el acceso.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-207, arquitectura de confianza cero, apartado 3, componentes lógicos",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-207.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q42",
    "topicId": "B4-T09",
    "blockId": "IV",
    "statement": "Un filtro procesa las reglas en orden y termina en la primera coincidencia. La regla 1 permite HTTPS desde Administración al portal. La 2 deniega HTTPS desde cualquier red al portal. La 3 permite tráfico interno. Un puesto de Soporte interno pide HTTPS al portal. ¿Qué regla decide?",
    "options": [
      "La 1, que permite la conexión",
      "La política final por falta de coincidencia",
      "La 3, que permite la conexión",
      "La 2, que deniega la conexión"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La primera regla exige un origen de Administración que no cumple este puesto.",
      "El protocolo y el destino satisfacen expresamente la regla 2.",
      "La evaluación terminó en la coincidencia anterior, aunque el origen sea interno.",
      ""
    ],
    "explanation": "Soporte no pertenece a Administración y la petición sí coincide con la segunda regla antes de llegar al permiso interno.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, reglas y políticas de cortafuegos",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q31",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En una trama Ethernet II sin etiquetas que transporta directamente IPv4, ¿qué valor hexadecimal tiene el campo EtherType?",
    "options": [
      "0x8100",
      "0x86DD",
      "0x0806",
      "0x0800"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es un identificador de etiqueta VLAN de cliente, no el de la carga IPv4.",
      "Se utiliza para indicar que la carga es IPv6.",
      "Es el valor asignado al protocolo ARP.",
      ""
    ],
    "explanation": "El identificador 0800 hexadecimal señala que a continuación comienza un datagrama IPv4.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 894 (IP sobre Ethernet), formato de trama",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc894.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q32",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "¿Qué método de acceso básico de IEEE 802.11 intenta evitar colisiones mediante escucha del medio y esperas aleatorias?",
    "options": [
      "Paso de testigo",
      "CSMA/CD",
      "CSMA/CA",
      "Acceso por turnos fijos TDMA"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La autorización se iría pasando mediante un testigo entre estaciones.",
      "Este método se basa en detectar colisiones durante la transmisión en el medio compartido.",
      "",
      "Se asignan intervalos temporales en vez de competir con espera aleatoria."
    ],
    "explanation": "Las estaciones escuchan el canal y emplean espera aleatoria para reducir coincidencias al transmitir.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8325 (Mapeo de Diffserv a IEEE 802.11), terminología y acceso al medio",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8325.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q33",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Dos equipos agrupan varios enlaces Ethernet físicos compatibles. ¿Cómo presenta la agregación 802.1AX el conjunto al cliente MAC?",
    "options": [
      "Como un repetidor eléctrico multipuerto",
      "Como una subred IP por cada trama",
      "Como un túnel de nivel de aplicación",
      "Como un enlace lógico único"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "No se fusionan las señales físicas de los enlaces como en un concentrador.",
      "La agregación se resuelve en el enlace y no crea subredes IP por trama.",
      "El grupo agrega enlaces MAC y no requiere encapsulación de aplicación.",
      ""
    ],
    "explanation": "El grupo ofrece una interfaz lógica que reúne las capacidades de varios enlaces físicos.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.1AX, agregación de enlaces, alcance de IEEE 802.1AX",
    "sourceUrl": "https://1.ieee802.org/tsn/802-1ax-rev/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q34",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Sin preámbulo ni delimitador y contando la FCS, ¿cuál es el máximo de una trama Ethernet básica sin etiqueta con 1.500 octetos de datos?",
    "options": [
      "1.514 octetos",
      "1.500 octetos",
      "1.518 octetos",
      "1.522 octetos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Cuenta la cabecera y los datos pero omite la FCS.",
      "Solo incluye la carga de datos, no la envoltura MAC.",
      "",
      "Añade una etiqueta 802.1Q que el enunciado excluye."
    ],
    "explanation": "A los datos se añaden 14 octetos de cabecera Ethernet y cuatro de secuencia de comprobación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.3, formato y tamaño de trama Ethernet, tamaño máximo de trama MAC básica",
    "sourceUrl": "https://www.ieee802.org/3/as/public/0607/802.3as_overview.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q35",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Se encapsula un datagrama IPv4 de 30 octetos completos en Ethernet II sin etiqueta. ¿Cuánto relleno requiere el campo de datos para alcanzar el mínimo?",
    "options": [
      "4 octetos",
      "34 octetos",
      "16 octetos",
      "20 octetos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese tamaño corresponde a la FCS, que va fuera del campo de datos.",
      "Se ha usado como mínimo del campo el tamaño de toda la trama MAC.",
      "",
      "La cabecera IPv4 ya forma parte del datagrama y no determina el relleno."
    ],
    "explanation": "El campo de datos necesita 46 octetos y el datagrama aporta treinta, por lo que faltan dieciséis.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 894 (IP sobre Ethernet), tamaño mínimo del campo de datos",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc894.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q36",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En una LAN IPv4 con televisión multicast, ¿qué información observa un conmutador con IGMP snooping para decidir a qué puertos de usuarios reenviar cada grupo?",
    "options": [
      "Los informes de pertenencia a grupos IGMP",
      "Las consultas DNS de los televisores",
      "Las respuestas ARP del servidor de vídeo",
      "Los mensajes de renovación de concesiones DHCP"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La resolución de nombres no expresa la pertenencia de un puerto a un grupo IGMP.",
      "ARP asocia direcciones IP y de enlace, no destinos suscritos a cada grupo.",
      "La concesión de direcciones no determina los canales multicast solicitados."
    ],
    "explanation": "El conmutador aprende qué puertos conducen a receptores interesados en cada grupo multicast.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4541 (IGMP y MLD snooping), apartado 2.1, IGMP snooping",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4541.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q37",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En una superposición VXLAN, ¿cuántos bits tiene el identificador de segmento VNI?",
    "options": [
      "32 bits",
      "24 bits",
      "12 bits",
      "16 bits"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El campo de identificación no ocupa una palabra completa de 32 bits.",
      "",
      "Es la longitud del identificador de VLAN tradicional.",
      "Es la longitud de un puerto de transporte UDP, no del VNI."
    ],
    "explanation": "El VNI ocupa veinticuatro bits en la cabecera VXLAN y distingue los segmentos de la superposición.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 7348 (VXLAN), apartado 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7348.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q38",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En la notación hexadecimal habitual de una dirección MAC, ¿qué bit del primer octeto diferencia una dirección individual de una de grupo?",
    "options": [
      "El bit más significativo",
      "El bit menos significativo",
      "El cuarto bit menos significativo",
      "El segundo bit menos significativo"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El bit de mayor peso no señala por sí mismo el tipo individual o de grupo.",
      "",
      "No es la posición asignada al indicador individual o de grupo.",
      "Ese bit indica administración local o universal en la interpretación convencional."
    ],
    "explanation": "El bit de grupo ocupa la posición de menor peso del primer octeto en esa notación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9542 (Parámetros de IEEE 802 para protocolos de Internet), estructura de direcciones MAC de 48 bits",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9542.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q39",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "En una WLAN de acceso por contienda, ¿qué efecto directo tiene ampliar la ventana de contención al elegir la espera aleatoria?",
    "options": [
      "Amplía la capacidad de datos de cada trama MAC",
      "Aumenta el intervalo de valores posibles de espera",
      "Aumenta la potencia de emisión de cada estación",
      "Aumenta el ancho espectral del canal en MHz"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El tamaño de la trama no se deriva del sorteo de espera.",
      "",
      "El algoritmo decide cuándo transmitir y no el nivel de potencia.",
      "La ventana de contención es un parámetro de acceso y no de anchura de banda radio."
    ],
    "explanation": "La ventana acota el sorteo del contador de espera, por lo que ampliarla reparte los intentos entre más valores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8325 (Mapeo de Diffserv a IEEE 802.11), apartado 6.1.3, ventana de contención",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8325.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q40",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "¿A qué dirección MAC Ethernet se asigna el destino IPv6 multicast ff02::1:ff12:3456?",
    "options": [
      "33:33:ff:12:34:56",
      "01:00:5e:12:34:56",
      "33:33:00:01:ff:12",
      "33:33:ff:02:00:01"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El inicio 01:00:5e pertenece al mapeo de grupos IPv4 en Ethernet.",
      "Se han tomado dos grupos de la dirección IPv6 que no son los dos últimos.",
      "Se ha incorporado parte del prefijo IPv6 en vez de los cuatro octetos finales."
    ],
    "explanation": "Se antepone 33:33 a los 32 bits inferiores del destino, que en este caso son ff12:3456.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 2464 (IPv6 sobre Ethernet), apartado 7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc2464.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q41",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Un conmutador virtual debe encapsular tramas Ethernet para cruzar una infraestructura IP mediante VXLAN y desencapsularlas en el destino. ¿Qué función desempeña en los extremos?",
    "options": [
      "VXLAN Tunnel Endpoint (VTEP)",
      "Servidor de resolución DNS",
      "Agente de retransmisión DHCP",
      "Puente raíz del árbol de expansión"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Traduce nombres mediante consultas DNS sin encapsular tramas VXLAN.",
      "Traslada mensajes de configuración de red entre redes IP.",
      "Actúa como referencia para calcular una topología de enlace libre de bucles."
    ],
    "explanation": "El VTEP origina o termina el encapsulado que transporta las tramas del segmento virtual.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 7348 (VXLAN), apartados 4 y 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7348.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q42",
    "topicId": "B4-T10",
    "blockId": "IV",
    "statement": "Un equipo inserta una etiqueta IEEE 802.1Q en cada una de 2.500 tramas Ethernet de longitud máxima básica sin reducir los datos. ¿Cuántos octetos adicionales se transmiten por esas etiquetas?",
    "options": [
      "20.000 octetos",
      "30.000 octetos",
      "5.000 octetos",
      "10.000 octetos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Contaría ocho octetos por trama, propios de dos etiquetas de cuatro.",
      "Multiplica por doce como si los bits de identificación de VLAN fueran octetos completos.",
      "Equivale a contar dos octetos y omitir la otra mitad de la etiqueta.",
      ""
    ],
    "explanation": "La trama pasa de 1.518 a 1.522 octetos. El aumento de cuatro por trama suma diez mil.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.3, formato y tamaño de trama Ethernet, tamaños de tramas MAC básica y con etiqueta",
    "sourceUrl": "https://www.ieee802.org/3/as/public/0607/802.3as_overview.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  }
]
