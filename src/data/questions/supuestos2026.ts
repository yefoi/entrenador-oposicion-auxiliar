import type { Question } from '../../domain/types.ts'

export const supuestos2026: Question[] = [
  {
    "id": "B2-T03-Q51",
    "topicId": "B2-T03",
    "blockId": "II",
    "scenarioId": "III",
    "statement": "El revisor extrae una solicitud de la cola del piloto, añade la 104 al final y vuelve a extraer. ¿Qué identificador recibe en la segunda extracción?",
    "options": [
      "101",
      "103",
      "105",
      "104"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Es el elemento que ya salió en la primera extracción.",
      "",
      "Ocupaba la tercera posición antes de que empezara la revisión.",
      "Acaba de entrar al final y aún tiene dos solicitudes por delante."
    ],
    "explanation": "Tras atender la 101 quedan 103 y 105. La 104 se incorpora al final, de modo que sale la 103.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, interfaz Deque, uso como cola FIFO",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q51",
    "topicId": "B2-T06",
    "blockId": "II",
    "scenarioId": "III",
    "statement": "El equipo presenta el porcentaje de aciertos del piloto sobre todo el lote, contando ambos tipos de predicción correcta. Redondeado a una décima, ¿qué valor debe mostrar el panel?",
    "options": [
      "60,0 %",
      "90,8 %",
      "9,2 %",
      "80,0 %"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se obtiene dividiendo 24 entre los 40 duplicados reales. Es la sensibilidad para esa clase.",
      "",
      "Suma las 6 falsas alarmas y los 16 duplicados omitidos. Ese 22/240 mide la tasa de error.",
      "Es la proporción de las 30 alertas emitidas que correspondían a duplicados, sin incluir los aciertos negativos."
    ],
    "explanation": "De 240 solicitudes, 24 duplicadas y 194 no duplicadas se clasificaron bien. El cociente 218/240 da un 90,8 % al redondear.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, exactitud de un clasificador",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q51",
    "topicId": "B2-T05",
    "blockId": "II",
    "scenarioId": "III",
    "statement": "En el alta del portal se ha insertado la solicitud y el segundo adjunto no se puede guardar. La transacción sigue abierta. ¿Qué instrucción descarta todo el trabajo de esa alta?",
    "options": [
      "RELEASE SAVEPOINT adjunto",
      "SAVEPOINT adjunto",
      "COMMIT",
      "ROLLBACK"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Liberar un punto de retorno retira ese marcador sin deshacer las escrituras.",
      "Crear un punto de retorno por sí solo conserva los cambios anteriores de la transacción.",
      "Su finalidad es confirmar los cambios de una transacción válida. El fallo del adjunto podría haberse producido fuera del motor.",
      ""
    ],
    "explanation": "La solicitud y los adjuntos forman una sola unidad. ROLLBACK descarta sus cambios aún sin confirmar.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 16, transacciones, transacciones",
    "sourceUrl": "https://www.postgresql.org/docs/16/tutorial-transactions.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q52",
    "topicId": "B2-T06",
    "blockId": "II",
    "scenarioId": "III",
    "statement": "¿Qué operación del portal encaja mejor en el sistema OLAP del cuadro de mando descrito?",
    "options": [
      "Actualizar el estado del expediente 104",
      "Registrar un nuevo ciudadano con su NIF",
      "Comparar totales mensuales por provincia y trámite",
      "Dar de alta la solicitud y sus documentos"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Esa escritura modifica un registro de la actividad diaria del portal.",
      "Se incorpora una fila a los datos que permiten tramitar las solicitudes.",
      "",
      "El alta es una transacción sobre un expediente individual del sistema de tramitación."
    ],
    "explanation": "El panel cruza dimensiones y resume el histórico para analizar tendencias entre grupos.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, procesamiento analítico en línea, sistemas analíticos",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/data-guide/relational-data/online-analytical-processing",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q52",
    "topicId": "B2-T03",
    "blockId": "II",
    "scenarioId": "III",
    "statement": "El cliente envía por JSON un aviso de la 104. ¿Qué cuerpo es válido y conserva las comillas dobles rectas (U+0022) que rodean la palabra pendiente en el texto del aviso?",
    "options": [
      "{\"aviso\":\"Estado \\\\u0022pendiente\\\\u0022\"}",
      "{\"aviso\":\"Estado \\\"pendiente\\\"\"}",
      "{\"aviso\":\"Estado \\u0027pendiente\\u0027\"}",
      "{\"aviso\":\"Estado \\u00abpendiente\\u00bb\"}"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Cada pareja de barras representa una barra literal. El valor contendrá dos secuencias de texto con u0022 en lugar de los caracteres de comillas.",
      "",
      "El código U+0027 representa un apóstrofo. Las comillas dobles del aviso son U+0022.",
      "Los códigos U+00AB y U+00BB representan comillas angulares en vez de las rectas del mensaje."
    ],
    "explanation": "Las comillas interiores escapadas forman parte del valor. El nombre y el valor llevan comillas dobles de delimitación.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 8259 (JSON), §§ 4 y 7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8259.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q51",
    "topicId": "B3-T01",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Según las reglas del modelo de SOLICITUD, ¿qué dependencia queda refutada por la muestra completa?",
    "options": [
      "id_solicitud → estado",
      "nif_ciudadano → codigo_tramite",
      "codigo_tramite → nombre_tramite",
      "id_solicitud → nif_ciudadano"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La clave principal identifica una fila con su propio estado.",
      "",
      "Cada código identifica un trámite. La muestra no presenta dos nombres que contradigan esa regla.",
      "Los identificadores de la muestra son únicos y cada uno remite a un NIF."
    ],
    "explanation": "N2 solicita A en la fila 102 y B en la 104. El mismo determinante produce dos códigos diferentes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, dependencias funcionales",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q52",
    "topicId": "B3-T01",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "¿Qué cardinalidad entre CIUDADANO y TRÁMITE atestiguan por sí solas las filas 101, 102 y 104?",
    "options": [
      "Muchos a muchos",
      "Uno a uno",
      "Uno a muchos desde el ciudadano",
      "Muchos a uno desde el ciudadano"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La fila 102 ya comparte con la 101 el trámite A para otro ciudadano.",
      "Esa cardinalidad impediría asociar el trámite A a dos ciudadanos distintos.",
      "Acotaría a N2 a un único trámite, contradiciendo las filas 102 y 104."
    ],
    "explanation": "N1 y N2 comparten el trámite A. Además, N2 figura en A y B. Las dos direcciones admiten varios valores.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, relaciones entre entidades",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q51",
    "topicId": "B3-T04",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Al representar REQ-07 en UML, ¿qué multiplicidad debe leerse junto al extremo Documento de la asociación con Solicitud?",
    "options": [
      "1..5",
      "0..*",
      "1..1",
      "0..5"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Obligaría a presentar al menos un adjunto incluso donde se permite omitirlos.",
      "Deja sin imponer el límite superior de cinco documentos por solicitud.",
      "La unidad corresponde al otro extremo, pues cada documento tiene una única solicitud.",
      ""
    ],
    "explanation": "Se leen los documentos asociados a una sola solicitud. El requisito permite desde ninguno hasta cinco.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, multiplicidad de una asociación",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q51",
    "topicId": "B3-T03",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Para REQ-05 se ejecuta SELECT nif_ciudadano, codigo_tramite FROM solicitud GROUP BY nif_ciudadano, codigo_tramite HAVING COUNT(*) > 1. ¿Qué par devuelve la muestra?",
    "options": [
      "N1 y A",
      "N3 y C",
      "N2 y A",
      "N2 y B"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La 105 es la única fila de ese ciudadano y trámite, incluso con el plazo nulo.",
      "Aunque N2 aparece dos veces, solo la fila 102 pertenece al trámite A.",
      "El único B de N2 es la solicitud 104. La otra solicitud de N2 pertenece a A."
    ],
    "explanation": "Las filas 101 y 103 comparten el par completo y son las únicas que pasan el filtro de grupo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 16, SELECT, GROUP BY y HAVING",
    "sourceUrl": "https://www.postgresql.org/docs/16/sql-select.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q52",
    "topicId": "B3-T03",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "¿Qué fila produce SELECT COUNT(*), COUNT(plazo_tramite), SUM(plazo_tramite) FROM solicitud WHERE estado = 'PENDIENTE' sobre la muestra?",
    "options": [
      "2, 2, 30",
      "3, 2, 30",
      "3, 3, 30",
      "3, 2, 50"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El filtro por estado conserva la fila 105 aunque carezca de plazo.",
      "",
      "La fila 105 cuenta para COUNT(*), pero su plazo nulo se excluye de COUNT(plazo_tramite).",
      "El valor 50 agrega también los plazos de las dos solicitudes ya resueltas."
    ],
    "explanation": "Pasan 101, 104 y 105. Solo 10 y 20 aportan valores al recuento de plazos y a la suma.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 16, funciones de agregación, count y sum",
    "sourceUrl": "https://www.postgresql.org/docs/16/functions-aggregate.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q53",
    "topicId": "B3-T03",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Para seleccionar el último identificador de cada ciudadano, se calcula ROW_NUMBER() OVER (PARTITION BY nif_ciudadano ORDER BY id_solicitud DESC) AS rn en una subconsulta sobre SOLICITUD. ¿Qué identificadores conserva la consulta exterior con rn = 1?",
    "options": [
      "101, 104 y 105",
      "103, 104 y 102",
      "103, 104 y 105",
      "101, 102 y 105"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Son las solicitudes pendientes. La ventana se aplica sin filtrar por estado.",
      "La 102 ocupa el segundo lugar de N2 y falta la única fila de N3.",
      "",
      "Serían las primeras filas si se hubiera ordenado por identificador ascendente."
    ],
    "explanation": "Las tres particiones empiezan respectivamente por el mayor identificador de N1, de N2 y de N3.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 16, funciones de ventana, row_number",
    "sourceUrl": "https://www.postgresql.org/docs/16/functions-window.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q51",
    "topicId": "B3-T02",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Para REQ-08 se evalúa en Java int dias = 10; boolean avisar = dias > 10; ¿cuál es el valor de avisar después de estas declaraciones?",
    "options": [
      "true",
      "Error de compilación",
      "false",
      "null"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La igualdad activaría el aviso únicamente si se usara el operador mayor o igual.",
      "La comparación de dos enteros produce un boolean compatible con la variable.",
      "",
      "El tipo primitivo boolean solo admite los dos valores lógicos."
    ],
    "explanation": "En el límite hay exactamente diez días. El operador estricto exige haber superado ese valor.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, § 15.20.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q52",
    "topicId": "B3-T02",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "En Java 21 se procesa la columna de duplicados reales del piloto con int[] casos = {24, 16}; int suma = 0; for (int n : casos) { suma += n / 10; } ¿qué valor queda en suma?",
    "options": [
      "4",
      "2",
      "3",
      "1"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se obtendría al sumar los 40 casos antes de dividir por diez.",
      "Es el valor al terminar únicamente la primera vuelta del bucle.",
      "",
      "Corresponde al último cociente si se hubiera sobrescrito el acumulador."
    ],
    "explanation": "La división entera se ejecuta en cada iteración. Suma el cociente 2 y después el cociente 1.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, §§ 15.17.2 y 15.26.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q51",
    "topicId": "B3-T05",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Tras separar TRAMITE, cada solicitud apunta a un trámite mediante codigo_tramite. ¿Qué anotación JPA indica en esa asociación el nombre de la columna local de unión?",
    "options": [
      "@Table(name = \"codigo_tramite\")",
      "@Column(name = \"codigo_tramite\")",
      "@JoinTable(name = \"codigo_tramite\")",
      "@JoinColumn(name = \"codigo_tramite\")"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Table se aplica a la entidad para indicar su tabla principal de persistencia.",
      "Column sirve para propiedades de columna como un atributo básico. El atributo del caso es una asociación entre entidades.",
      "El parámetro name de JoinTable designaría una tabla de enlace y aquí se usa una columna local.",
      ""
    ],
    "explanation": "En la relación ManyToOne de Solicitud hacia Tramite, name identifica la columna de clave ajena de SOLICITUD.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.1, anotaciones ManyToOne y JoinColumn",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.1/jakarta-persistence-spec-3.1",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q52",
    "topicId": "B3-T05",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Un método Jakarta REST atiende GET /solicitudes/{id}. Para que la petición de la 104 asigne el segmento numérico al parámetro Java int numero, ¿cómo se anota ese parámetro?",
    "options": [
      "@HeaderParam(\"id\")",
      "@PathParam(\"numero\")",
      "@QueryParam(\"id\")",
      "@PathParam(\"id\")"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Obtendría un valor de una cabecera HTTP llamada id, ausente en la plantilla.",
      "El nombre del argumento Java puede diferir del de la variable que figura entre llaves.",
      "Buscaría un parámetro de la cadena de consulta, como el nif de la operación de listado.",
      ""
    ],
    "explanation": "La plantilla llama id a la parte variable de la ruta. Ese es el nombre que debe vincularse a numero.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Jakarta RESTful Web Services 3.1, parámetros de petición",
    "sourceUrl": "https://jakarta.ee/specifications/restful-ws/3.1/jakarta-restful-ws-spec-3.1",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q51",
    "topicId": "B3-T06",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Un ciudadano autorizado solicita de nuevo la 104 mediante GET con If-None-Match: W/\"v6\". La etiqueta del servidor sigue siendo la del contrato. ¿Qué respuesta corresponde si la petición sin condición devolvería 200?",
    "options": [
      "204 No Content",
      "304 Not Modified",
      "412 Precondition Failed",
      "200 OK"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Ese código indica éxito sin contenido y figura en el contrato de anulación. Aquí se está validando una copia de lectura.",
      "",
      "Cuando falla esta condición en GET o HEAD se usa la respuesta específica 304. El código 412 se aplica a los demás métodos.",
      "Ignora la condición de lectura. La marca débil no impide la coincidencia entre estas dos etiquetas."
    ],
    "explanation": "If-None-Match usa comparación débil. W/\"v6\" coincide con \"v6\" y GET se resuelve sin retransmitir la representación.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), §§ 13.1.2 y 15.4.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q52",
    "topicId": "B3-T06",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "El servidor anula la 104 según el contrato. ¿Qué respuesta respeta tanto el código previsto como las reglas HTTP de longitud y contenido?",
    "options": [
      "204 sin contenido y sin Content-Length",
      "200 con un objeto JSON de confirmación",
      "204 sin contenido y con Content-Length: 0",
      "204 con un objeto JSON de confirmación"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Puede servir en otro diseño para DELETE, pero la anulación definida en este contrato se documenta con 204.",
      "Incluso indicar una longitud nula infringe la prohibición de esa cabecera para 204.",
      "Un objeto de confirmación constituiría contenido en una respuesta que debe terminar tras los campos de cabecera."
    ],
    "explanation": "Una respuesta 204 termina tras las cabeceras. HTTP prohíbe enviar Content-Length en ese estado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), §§ 8.6 y 15.3.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q51",
    "topicId": "B3-T07",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Se implementa el listado del portal con un formulario GET sin JavaScript. ¿Qué control envía por sí mismo el par nif=N2 al remitirlo sin editarlo?",
    "options": [
      "<input name=\"N2\" value=\"nif\" readonly>",
      "<input name=\"nif\" value=\"N2\" disabled>",
      "<input name=\"nif\" value=\"N2\" readonly>",
      "<input id=\"nif\" value=\"N2\" readonly>"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Invertir nombre y valor produciría el par N2=nif en la consulta.",
      "Los controles deshabilitados quedan fuera de la lista de entradas que se envía.",
      "",
      "El identificador sirve para referenciar el elemento. Falta el nombre que se incluiría en la consulta."
    ],
    "explanation": "Un campo de texto de solo lectura conserva el nombre y el valor al formar los datos del formulario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, infraestructura de formularios, construcción de la lista de entradas de un formulario",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q52",
    "topicId": "B3-T07",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Para cumplir REQ-04, una página en castellano intercala un párrafo en gallego. ¿Qué fragmento declara correctamente el idioma de ese párrafo en HTML servido como text/html?",
    "options": [
      "<p lang=\"gl\">Grazas</p>",
      "<p dir=\"gl\">Grazas</p>",
      "<p hreflang=\"gl\">Grazas</p>",
      "<p lang=\"ga\">Grazas</p>"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "dir describe la dirección de escritura y sus valores admisibles no son códigos de idioma.",
      "hreflang informa sobre el idioma de un destino enlazado y no declara el de un párrafo.",
      "ga es el código de irlandés. Aunque el atributo es adecuado, la lengua indicada sería otra."
    ],
    "explanation": "El atributo lang identifica la lengua del contenido del elemento. El código de gallego es gl.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, semántica y atributos globales, atributos lang y xml:lang",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/dom.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q51",
    "topicId": "B3-T08",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Se mantendrá el tamaño normal del texto observado en la auditoría. De estas propuestas, ¿cuál tiene el menor contraste final que cumple el nivel AA, usando los valores exactos?",
    "options": [
      "4,50:1",
      "4,49:1",
      "7,00:1",
      "4,20:1"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Aunque se aproxime al valor requerido, el cálculo de conformidad se hace sin redondear al alza.",
      "También sería conforme para AA e incluso alcanzaría AAA, pero se pide el menor valor ofrecido.",
      "Mejora el valor medido en el informe en una décima, pero se queda por debajo de 4,5:1."
    ],
    "explanation": "El texto normal parte de 4,1:1 y debe alcanzar al menos 4,5:1. La igualdad cumple el umbral.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.4.3 Contraste mínimo",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q52",
    "topicId": "B3-T08",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "El ciudadano N1 se ha autenticado y pide la solicitud 104. Según REQ-03 y la muestra, ¿qué decisión debe tomar el servidor antes de devolver los datos?",
    "options": [
      "Denegar la consulta porque el trámite B carece de plazo",
      "Permitir la consulta porque la solicitud sigue pendiente",
      "Permitir el acceso porque N1 figura en las filas 101 y 103",
      "Denegar la consulta porque la titularidad corresponde a N2"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La fila 104 consigna 20 días para B. Tampoco es el plazo el criterio de autorización.",
      "El estado de tramitación de la 104 no autoriza a consultarla a otros ciudadanos.",
      "Esas filas acreditan titularidad sobre expedientes distintos del solicitado.",
      ""
    ],
    "explanation": "El requisito limita la consulta a expedientes propios. La fila 104 pertenece a N2 y la identidad de la sesión es N1.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-53 Rev. 5, controles de seguridad y privacidad, AC-3, control de acceso",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q51",
    "topicId": "B3-T09",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Antes de preparar el cambio mostrado en git status, ¿qué orden permite inspeccionar solo las diferencias de EstadoResource.java entre el árbol de trabajo y el índice?",
    "options": [
      "git diff -- src/api/EstadoResource.java",
      "git log -p -- src/api/EstadoResource.java",
      "git diff HEAD~1 HEAD -- src/api/EstadoResource.java",
      "git diff --cached -- src/api/EstadoResource.java"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Recorre parches de confirmaciones históricas que afectan al archivo, sin incluir la modificación local pendiente.",
      "Compara dos confirmaciones de main. Ninguna representa los cambios locales que aún se ven en git status.",
      "La vista cached muestra lo ya preparado frente a HEAD y omite la modificación pendiente del caso."
    ],
    "explanation": "Sin un commit de referencia ni la opción cached, diff compara el fichero de trabajo con la versión del índice.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git diff, comparación del árbol de trabajo con el índice",
    "sourceUrl": "https://git-scm.com/docs/git-diff",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q52",
    "topicId": "B3-T09",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "Con el grafo del repositorio del portal, ¿qué identificador abreviado corresponde al resultado de git merge-base main correccion-plazo?",
    "options": [
      "8f2c1a4",
      "3d91b02",
      "a4e77c1",
      "1c05d90"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es la punta de main y no es un antecesor del cambio de plazo.",
      "Contiene la validación del NIF en main después de separarse las dos ramas.",
      "Es la punta exclusiva de correccion-plazo y no aparece en la línea de ascendencia de main.",
      ""
    ],
    "explanation": "Es el último antecesor compartido antes de que las dos ramas avancen por caminos distintos.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git merge-base, ancestro común más reciente",
    "sourceUrl": "https://git-scm.com/docs/git-merge-base",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q53",
    "topicId": "B3-T09",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "En otra ejecución se mantienen los tiempos del informe. Si las dos pruebas fallidas pasan y todo lo demás sigue correcto, ¿tras cuántos segundos de ejecución secuencial puede empezar el despliegue, sin esperas de cola?",
    "options": [
      "50 segundos",
      "26 segundos",
      "38 segundos",
      "12 segundos"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La diferencia entre las duraciones de las etapas carece de efecto sobre el instante de inicio del despliegue.",
      "Es la duración aislada de las pruebas, sin sumar la compilación anterior.",
      "Al finalizar la compilación queda por ejecutar la etapa que se declara en needs."
    ],
    "explanation": "Compilar ocupa 12 segundos y las pruebas consumen otros 38. Al completarse ambas etapas correctamente, se satisface la dependencia del despliegue.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "GitHub Docs, sintaxis de flujos de trabajo de GitHub Actions, dependencias entre trabajos con jobs.<job_id>.needs",
    "sourceUrl": "https://docs.github.com/es/actions/reference/workflows-and-actions/workflow-syntax",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q54",
    "topicId": "B3-T09",
    "blockId": "III",
    "scenarioId": "III",
    "statement": "El equipo prueba REQ-08 con días enteros no negativos. ¿Qué par cubre la frontera entre ausencia y emisión del aviso aplicando el análisis de dos valores?",
    "options": [
      "11 y 12 días",
      "9 y 11 días",
      "10 y 11 días",
      "9 y 10 días"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Las dos pruebas esperan aviso y dejan fuera el último día sin aviso.",
      "Cambian los resultados esperados, pero se salta el valor diez que permite detectar un aviso un día antes de tiempo.",
      "",
      "Ninguno de los dos valores supera diez días, por lo que ambos esperan el mismo resultado."
    ],
    "explanation": "Diez es el último valor sin aviso y once el primero con aviso. El par pone a prueba ambos lados contiguos de la frontera.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, § 4.2.2 análisis de valores frontera",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q51",
    "topicId": "B2-T01",
    "blockId": "II",
    "scenarioId": "IV",
    "statement": "¿Cuánto ocupa exactamente el fichero diario de métricas descrito en la propuesta de continuidad, sin contar metadatos del sistema de archivos?",
    "options": [
      "2 MiB",
      "1 MiB",
      "512 KiB",
      "8 MiB"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se obtendría con 1 024 bytes por registro, el doble del tamaño del caso.",
      "",
      "Esta cifra solo da cabida a 1 024 registros de los 2 048 especificados.",
      "Multiplicar por ocho convierte la cantidad de bytes en bits, sin aumentar la capacidad en bytes."
    ],
    "explanation": "2 048 registros por 512 bytes dan 1 048 576 bytes, que equivalen a 2 elevado a 20 bytes.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "IEC 60027-2, prefijos binarios (NIST), mebibyte",
    "sourceUrl": "https://physics.nist.gov/cuu/Units/binary.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q53",
    "topicId": "B2-T03",
    "blockId": "II",
    "scenarioId": "IV",
    "statement": "La consola coloca A1, A2 y A3 en la pila en el orden de la muestra. Si deshace dos altas seguidas, ¿qué alarma se retira primero y cuál queda al final en la pila?",
    "options": [
      "Sale servicio y queda puerto",
      "Sale puerto y queda servicio",
      "Sale disco y queda puerto",
      "Sale servicio y queda disco"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Corresponde a una cola FIFO, donde se retiraría la alarma más antigua antes que la última.",
      "Disco es A2. Solo llega a la cima después de retirar la última alarma registrada.",
      "Identifica bien la primera extracción, pero la segunda también retira A2, la alarma de disco."
    ],
    "explanation": "El orden de retirada es A3 y A2. Se elimina primero la alarma de servicio y sobrevive A1, del puerto.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, interfaz Deque, uso como pila LIFO",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q52",
    "topicId": "B2-T05",
    "blockId": "II",
    "scenarioId": "IV",
    "statement": "¿Qué búsqueda sobre el registro INC aprovecha directamente el orden de las claves del árbol B descrito, sin crear otro índice ni transformar la columna?",
    "options": [
      "Mensajes que contienen el fragmento Gi1/0/3",
      "Incidencias con recuperación superior a una hora",
      "Aperturas entre las 09:00 y las 10:00 del miércoles",
      "Actuaciones cuyo responsable fue Guardia"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Buscar un fragmento textual no delimita un rango de fechas de apertura del índice.",
      "La duración exige también el cierre del incidente y no se obtiene del orden de apertura por sí solo.",
      "",
      "El responsable es un dato distinto de la fecha y hora que sirven como clave."
    ],
    "explanation": "Una condición de rango sobre la marca de apertura usa el orden del árbol. La incidencia de las 09:20 cae dentro del intervalo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, tipos de índices, índices de árbol B",
    "sourceUrl": "https://www.postgresql.org/docs/18/indexes-types.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q53",
    "topicId": "B2-T06",
    "blockId": "II",
    "scenarioId": "IV",
    "statement": "De las incidencias reales de la evaluación, ¿qué porcentaje deja sin detectar el modelo de alertas de la sede?",
    "options": [
      "75 %",
      "25 %",
      "20 %",
      "33,33 %"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Es la sensibilidad obtenida con los 60 aciertos positivos, que mide la fracción detectada.",
      "",
      "Los 20 casos omitidos son un recuento absoluto que aún hay que dividir entre los 80 reales.",
      "Divide las 20 omisiones entre 60 detecciones, en lugar de entre todas las incidencias reales."
    ],
    "explanation": "De 80 incidencias reales, 60 se detectan. Quedan 20 falsos negativos y su proporción es 20/80.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, sensibilidad de un clasificador",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q51",
    "topicId": "B2-T04",
    "blockId": "II",
    "scenarioId": "IV",
    "statement": "Según el montaje mostrado por df, ¿qué fichero reside en el sistema de archivos lleno si no hay enlaces ni otros montajes bajo las rutas indicadas?",
    "options": [
      "/opt/portal/app",
      "/var/log/portal.log",
      "/home/guardia/portal.log",
      "/etc/portal/app.conf"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El ejecutable se encuentra bajo /opt, fuera del subárbol que figura lleno.",
      "",
      "El nombre del fichero no determina el montaje. La ruta comienza en el directorio de usuarios.",
      "La configuración de /etc pertenece a otra rama de la jerarquía, sin el prefijo del montaje saturado."
    ],
    "explanation": "El montaje /var incluye el subdirectorio log. El informe asigna ese sistema de archivos a /dev/sda2.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, estructura del sistema de archivos, directorio /var",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/hier.7.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q51",
    "topicId": "B4-T07",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Se reserva la última dirección de host utilizable de la VLAN de gestión de red para un equipo de monitorización. ¿Cuál es según el plan?",
    "options": [
      "10.20.99.14",
      "10.20.99.15",
      "10.20.10.62",
      "10.20.99.13"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Todos los bits de host están a uno. Es la difusión de esta subred, no una dirección unicast para el equipo.",
      "Es el último host de la VLAN de puestos de gestión y aquí se pide la VLAN 99.",
      "Es una dirección de host válida, pero queda otra utilizable por encima dentro del mismo prefijo."
    ],
    "explanation": "La red 10.20.99.0/28 comprende de .0 a .15. La .15 es la difusión y .14 es el último host ordinario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 4632 (CIDR), § 3.1 y RFC 1122 § 3.2.1.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4632.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T04-Q51",
    "topicId": "B4-T04",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "En la VLAN de servidores se ocupan únicamente la puerta de enlace, portal y correo. Descontando red y difusión, ¿cuántas direcciones quedan libres en esa subred?",
    "options": [
      "30 direcciones",
      "29 direcciones",
      "28 direcciones",
      "27 direcciones"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es la cantidad inicial de direcciones utilizables antes de asignar las tres que identifica el caso.",
      "Resta los tres equipos a las 32 direcciones sin excluir las de red y difusión.",
      "Parte de 30 utilizables y descuenta los dos servidores, pero la puerta de enlace también consume una.",
      ""
    ],
    "explanation": "La máscara /27 reserva cinco bits para hosts. De 32 direcciones se excluyen dos especiales y tres ya ocupadas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 4632 (CIDR), § 3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4632.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T07-Q52",
    "topicId": "B4-T07",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Desde un puesto 10.20.10.38 con la máscara del plan y solo la ruta conectada y la predeterminada, ¿para qué dirección IPv4 consultaría ARP al enviar el primer paquete al portal con la caché vacía?",
    "options": [
      "10.20.10.1",
      "10.20.20.5",
      "10.20.10.38",
      "10.20.20.1"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Es el destino IP final del portal, pero su interfaz pertenece a otra red de difusión.",
      "El puesto ya conoce su dirección local y aquí necesita resolver la del siguiente salto.",
      "Es la puerta del lado de los servidores. El puesto debe resolver la de su propio segmento."
    ],
    "explanation": "El portal está fuera de la red local /26. La trama se entrega al siguiente salto de la VLAN 10 y se necesita su dirección de enlace.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 1122 (Requisitos de hosts de Internet), § 3.3.1.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1122.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q51",
    "topicId": "B4-T06",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Al comparar la tarjeta del puesto con la salida del conmutador, ¿qué diferencia documentada en Gi1/0/3 es compatible con los errores observados?",
    "options": [
      "Un gigabit en el puerto y cien megabits en el puesto",
      "Dúplex completo en el puesto y semidúplex en el puerto",
      "Dúplex completo en el puerto y semidúplex en el puesto",
      "Cien megabits en el puerto y un gigabit en el puesto"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La fila de Gi1/0/3 indica 100 Mb/s, la misma velocidad que se ha fijado en la tarjeta.",
      "",
      "Invierte los dos extremos. La columna del conmutador muestra half para ese enlace.",
      "La tarjeta también está configurada a 100 Mb/s, según la lectura del otro extremo."
    ],
    "explanation": "La tarjeta tiene fijado el modo full y el puerto muestra half. Esa discrepancia permite colisiones tardías en el lado semidúplex.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Cisco, negociación de velocidad y dúplex en Ethernet, negociación y discrepancias de dúplex",
    "sourceUrl": "https://www.cisco.com/c/en/us/support/docs/lan-switching/ethernet/10561-3.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T06-Q52",
    "topicId": "B4-T06",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "¿Qué porcentaje de la capacidad nominal de recepción de Gi1/0/5 representa el tráfico útil medido durante los ocho segundos, usando megabits decimales y sin añadir cabeceras?",
    "options": [
      "40 %",
      "50 %",
      "2,5 %",
      "5 %"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Toma los 400 megabits de toda la muestra como si se hubiesen recibido en un solo segundo.",
      "Surge al comparar los 50 Mb/s con el enlace de 100 Mb/s de Gi1/0/3, que no es el puerto medido.",
      "Duplica la capacidad de referencia por el modo full. Se está midiendo únicamente el sentido de recepción.",
      ""
    ],
    "explanation": "50 millones de bytes equivalen a 400 millones de bits. Dividir entre ocho segundos da 50 Mb/s, un 5 % de los 1 000 Mb/s de recepción.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 5136 (Capacidad de redes), capacidad y uso del enlace",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc5136.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T10-Q51",
    "topicId": "B4-T10",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Sin filtrado especial, un puesto envía una difusión de nivel 2 por Gi1/0/1. De los siguientes puertos del cuadro, ¿cuál la reenviará como puerto de acceso conectado de la misma VLAN?",
    "options": [
      "Gi1/0/24",
      "Gi1/0/5",
      "Gi1/0/4",
      "Gi1/0/2"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Puede transportar la trama etiquetada, pero funciona como troncal y se pregunta por un puerto de acceso.",
      "Está conectado a la VLAN 20, fuera del dominio de difusión del puesto.",
      "El cuadro de estado lo muestra sin enlace activo para transmitir la trama.",
      ""
    ],
    "explanation": "Gi1/0/2 comparte la VLAN 10 con el origen y es un puerto de acceso conectado. Gi1/0/3 también la recibe, pero no figura entre las opciones.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "IEEE 802.1, redes puenteadas y VLAN, VLAN y puentes IEEE 802.1Q",
    "sourceUrl": "https://1.ieee802.org/tsn/802-1q-2022/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q51",
    "topicId": "B4-T01",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "En el sistema de archivos lleno se quiere ver el espacio ocupado por /var y por cada subdirectorio inmediato, en unidades legibles y sin listar niveles más profundos. ¿Qué orden de GNU Coreutils cumple las tres condiciones?",
    "options": [
      "du -h --max-depth=1 /var",
      "du -h --max-depth=0 /var",
      "du -h --max-depth=2 /var",
      "df -h --output=used /var"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Limitar la profundidad a cero muestra únicamente el total del directorio de partida.",
      "También se mostrarían directorios dos niveles por debajo de /var, fuera del desglose pedido.",
      "Informa del uso del sistema de archivos del montaje, sin calcular subtotales para cada directorio."
    ],
    "explanation": "La salida incluye el total de /var y los subtotales situados a un nivel de profundidad. La opción -h adapta las unidades.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "GNU Coreutils, du, opciones -h y --max-depth",
    "sourceUrl": "https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T01-Q52",
    "topicId": "B4-T01",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "En la fecha del incidente, ¿qué orden limita el diario a app-portal desde la apertura de INC-4471 hasta el reinicio, ambos incluidos, en la hora local del servidor?",
    "options": [
      "journalctl -u app-portal --since 09:20 --until 10:40",
      "journalctl -u nginx --since 09:20 --until 10:05",
      "journalctl -u app-portal --since 09:20 --until 10:05",
      "journalctl -u app-portal --since 09:12 --until 10:05"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese límite final incluye toda la recuperación posterior al reinicio.",
      "Acota el intervalo correcto, pero selecciona el servidor web en lugar del servicio de aplicación.",
      "",
      "El primer aviso se produjo ocho minutos antes de que se abriera el registro INC-4471."
    ],
    "explanation": "La incidencia se abre a las 09:20 y el reinicio se registra a las 10:05. El filtro -u selecciona el servicio del portal.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "systemd, manual de journalctl, filtros por unidad y hora",
    "sourceUrl": "https://www.freedesktop.org/software/systemd/man/latest/journalctl.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q51",
    "topicId": "B4-T02",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Manteniendo el aislamiento indicado en el plan, ¿qué destino TCP debe usar app-portal en lugar del que aparece en el error para llegar al proceso postgres que se muestra en el diagnóstico?",
    "options": [
      "10.20.20.5:5432",
      "127.0.0.1:443",
      "10.20.20.9:5432",
      "127.0.0.1:5432"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es la interfaz de la VLAN de servidores. El proceso de base de datos solo figura enlazado al bucle local.",
      "Ese puerto está asociado al servidor web nginx y no al proceso postgres.",
      "La dirección se asigna al servidor de correo que el plan excluye como host de base de datos.",
      ""
    ],
    "explanation": "El listado del servidor del portal muestra postgres a la escucha en el bucle local IPv4 y puerto 5432. Es el destino previsto para el cliente local.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, conexiones y autenticación, listen_addresses y port",
    "sourceUrl": "https://www.postgresql.org/docs/18/runtime-config-connection.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T08-Q51",
    "topicId": "B4-T08",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Se añade un segundo MX con preferencia 30 y nombre respaldo.organismo.gob. Si los dos destinos están disponibles, ¿a qué nombre debe intentar entregar primero un emisor SMTP que consulta el dominio?",
    "options": [
      "_spf.organismo.gob",
      "respaldo.organismo.gob",
      "portal.organismo.gob",
      "correo.organismo.gob"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El nombre se utiliza en la autorización SPF y no designa un intercambiador en los registros mostrados.",
      "La preferencia 30 lo deja después del intercambiador de valor 10.",
      "Es un registro A del servidor de aplicación y no figura como destino MX del dominio.",
      ""
    ],
    "explanation": "El MX existente tiene preferencia 10. En la selección de MX se prueban primero los valores numéricos menores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 1035 (Mensajes DNS), § 3.3.9 y RFC 5321 § 5.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1035.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q51",
    "topicId": "B4-T03",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Al evaluar el SPF publicado, la consulta recursiva de include:_spf.organismo.gob devuelve softfail. Si no hay errores ni otros mecanismos aparte de los mostrados, ¿qué resultado final produce el registro del dominio principal?",
    "options": [
      "softfail",
      "fail",
      "neutral",
      "pass"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El resultado del dominio incluido no se copia al registro principal cuando el mecanismo no coincide.",
      "",
      "El registro principal sí alcanza un mecanismo que coincide con cualquier emisor restante y lleva calificador negativo.",
      "Habría que obtener pass en la evaluación incluida para que el primer mecanismo autorizase al emisor."
    ],
    "explanation": "Solo pass hace coincidir include en este caso. Con softfail se continúa y el mecanismo final -all devuelve fail.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 7208 (SPF), § 5.2, mecanismo include",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc7208.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q52",
    "topicId": "B4-T03",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "¿Qué finalidad tiene la dirección dmarc@organismo.gob en el registro TXT mostrado para el dominio?",
    "options": [
      "Aceptar el correo que rechaza el primer MX",
      "Recibir informes agregados de autenticación",
      "Recibir una copia de cada mensaje en cuarentena",
      "Autorizar al emisor en la evaluación de SPF"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La ruta de entrega alternativa se indicaría con otro registro MX y su correspondiente preferencia.",
      "",
      "La preferencia de tratamiento y la petición de informes son independientes. rua no indica un buzón de mensajes sospechosos.",
      "La autorización se comprueba en el registro que empieza por v=spf1, no en la dirección de informes."
    ],
    "explanation": "La etiqueta rua contiene una URI de correo para la recepción de informes DMARC agregados solicitados por el dominio.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 9989 (DMARC), etiqueta rua del registro DMARC",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9989.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q53",
    "topicId": "B4-T03",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "El proveedor de la propuesta de continuidad registra automáticamente las horas de cómputo y el almacenamiento usado por las máquinas virtuales. ¿Qué característica de la nube justifica que el organismo pueda verificar esos consumos?",
    "options": [
      "Elasticidad rápida",
      "Autoservicio bajo demanda",
      "Servicio medido",
      "Acceso amplio a la red"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Permite ampliar y reducir capacidad según la demanda. El enunciado especifica seguimiento del consumo.",
      "Describe el aprovisionamiento por iniciativa del consumidor, sin requerir intervención humana del proveedor para cada alta.",
      "",
      "Explica el acceso de diferentes dispositivos a los recursos, no la contabilización de horas y almacenamiento."
    ],
    "explanation": "El proveedor contabiliza recursos utilizados y puede comunicar el consumo al organismo, incluso si el contrato aplica tarifa plana.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-145, definición de computación en la nube, características esenciales",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T03-Q54",
    "topicId": "B4-T03",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "El pod del portal de respaldo ya está fuera del tráfico por saturación. La sonda de disponibilidad tiene successThreshold de 2 y devuelve éxito, fallo, éxito y éxito, en ese orden. Si las demás condiciones se cumplen, ¿cuándo vuelve a estar listo?",
    "options": [
      "Tras la cuarta comprobación",
      "Tras la segunda comprobación",
      "Tras la primera comprobación",
      "Tras la tercera comprobación"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La segunda comprobación detecta un fallo que reinicia la cuenta de éxitos necesarios.",
      "Un solo éxito sería suficiente con el umbral predeterminado de uno, que se ha cambiado en este caso.",
      "Suma dos éxitos separados por un fallo. El umbral de recuperación exige que sean consecutivos."
    ],
    "explanation": "La recuperación requiere dos éxitos consecutivos. La segunda comprobación corta la primera racha y la secuencia válida es la tercera seguida de la cuarta.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "Kubernetes, sondas de salud, configuración de sondas, successThreshold",
    "sourceUrl": "https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q52",
    "topicId": "B4-T02",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Un fichero se modifica el lunes a mediodía y permanece intacto el resto de la semana. Siguiendo el plan, ¿en qué copias diferenciales de esa misma semana debe estar su nueva versión?",
    "options": [
      "En las del lunes al sábado",
      "Solo en la del sábado",
      "En las del martes al sábado",
      "Solo en la del martes"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La ejecución del lunes fue a la una de la madrugada. Aún no existía entonces la versión del mediodía.",
      "La retención permite conservar más de una diferencial y las ejecuciones del martes al viernes también recogen el cambio.",
      "",
      "Sería el comportamiento esperado de una cadena incremental diaria con un único cambio posterior al lunes a la una."
    ],
    "explanation": "La ejecución del lunes precede al cambio. Cada diferencial posterior incluye los cambios desde la completa del domingo, aunque no se repitan.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-34 Rev. 1, planificación de contingencias, copias diferenciales",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T02-Q53",
    "topicId": "B4-T02",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Se quiere reconstruir PostgreSQL justo antes del reinicio del miércoles, a las 10:04. La copia base de las 00:00 terminó correctamente a las 00:15. ¿Qué conjunto permite la recuperación a ese instante si el archivado está completo?",
    "options": [
      "La base de ese día y los WAL requeridos hasta las 10:04",
      "Los WAL del miércoles sin ninguna copia base",
      "La copia base del miércoles sin registros posteriores",
      "La completa de ficheros y la diferencial del miércoles"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Los registros de cambios necesitan un estado físico inicial coherente sobre el que reproducirse.",
      "Le faltarían las transacciones posteriores a la copia que deben reflejarse a las 10:04.",
      "El plan reserva esos trabajos para ficheros y no incorpora en ellos la cadena de recuperación de PostgreSQL."
    ],
    "explanation": "La copia física proporciona el punto inicial. Reproducir la secuencia necesaria de WAL hasta el objetivo reconstruye los cambios posteriores.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, archivado continuo y recuperación a un instante, copia base y recuperación a un instante",
    "sourceUrl": "https://www.postgresql.org/docs/18/continuous-archiving.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q51",
    "topicId": "B4-T05",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Según el criterio de inicio del plan y el registro de actuaciones, ¿qué margen quedó al restablecer el servicio respecto al objetivo de recuperación?",
    "options": [
      "Se retrasó 33 minutos",
      "Se adelantó 2 minutos",
      "Se adelantó 10 minutos",
      "Se adelantó 55 minutos"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Toma como final las 11:15, hora de copia de registros, en lugar del momento de recuperación del servicio.",
      "",
      "Ese margen sale de empezar el cómputo a las 09:20, cuando se abrió el registro y ya habían transcurrido ocho minutos.",
      "Se obtiene si se cuenta solo a partir del reinicio de las 10:05, omitiendo los primeros 53 minutos."
    ],
    "explanation": "El primer aviso fue a las 09:12 y el límite de 90 minutos vencía a las 10:42. El servicio volvió a las 10:40.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-34 Rev. 1, planificación de contingencias, objetivo de tiempo de recuperación (RTO)",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q52",
    "topicId": "B4-T05",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "¿Qué evidencia del instante anterior a las 10:05 quedó especialmente comprometida por la actuación anotada a esa hora, aunque se conservaran los discos?",
    "options": [
      "Las copias diferenciales almacenadas en el NAS",
      "La versión escrita del plan de direccionamiento",
      "La lista de procesos y sus datos en memoria",
      "La copia completa guardada en la cinta del domingo"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Esos ficheros persisten en un equipo separado que no figura como reiniciado en el registro.",
      "El documento de red se mantiene independientemente de los procesos del servidor de aplicación.",
      "",
      "El soporte está fuera del servidor reiniciado y su contenido no depende de la RAM de ese equipo."
    ],
    "explanation": "El reinicio sustituye el estado volátil de la instancia. Una copia posterior de registros no reproduce toda la memoria anterior.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 3227 (Recogida y conservación de evidencias), § 2.1, orden de volatilidad",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3227.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T05-Q53",
    "topicId": "B4-T05",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Después de la actuación de las 11:15 se entrega una copia de los registros a otro equipo. ¿Qué anotación subsana específicamente la carencia de trazabilidad indicada en el caso?",
    "options": [
      "Nombre del servicio, código de salida y tiempo de arranque",
      "Duración del corte, número de usuarios y hora de recuperación",
      "Identidad de quien entrega y recibe, instante y evidencia transferida",
      "Máscara de la red, puerta de enlace y puerto del conmutador"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Documenta el diagnóstico técnico del servidor, pero deja desconocidas las personas que custodiaron la copia.",
      "Son métricas de impacto del servicio. No explican quién recibió los registros ni cuándo.",
      "",
      "Estos datos describen el entorno donde ocurrió la incidencia, sin identificar la transferencia de registros."
    ],
    "explanation": "La cadena de custodia permite reconstruir quién tuvo la evidencia, durante qué periodo y cómo pasó de una persona a otra.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "RFC 3227 (Recogida y conservación de evidencias), § 4.1, cadena de custodia",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3227.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B4-T09-Q51",
    "topicId": "B4-T09",
    "blockId": "IV",
    "scenarioId": "IV",
    "statement": "Solo se debe permitir a los puestos de la VLAN 10 iniciar conexiones TCP al HTTPS del portal. Con denegación predeterminada y seguimiento de estado, ¿qué regla de salida cumple ese alcance con los datos del caso?",
    "options": [
      "Origen 10.20.10.0/24, destino 10.20.20.5/32, TCP 443",
      "Origen 10.20.10.0/26, destino 10.20.20.0/27, TCP 443",
      "Origen 10.20.10.0/26, destino 10.20.20.9/32, TCP 443",
      "Origen 10.20.10.0/26, destino 10.20.20.5/32, TCP 443"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El prefijo de origen amplía el permiso a direcciones que quedan fuera de la red de puestos definida en el plan.",
      "El destino permitiría conexiones a todos los servidores de la VLAN, incluido el correo, en lugar de al portal concreto.",
      "La dirección indicada corresponde al servidor de correo. El registro A del portal señala otra dirección.",
      ""
    ],
    "explanation": "El prefijo abarca los puestos del plan y la dirección de destino identifica únicamente al portal. El puerto coincide con el proceso web.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Supuesto 2026 · Banco propio no oficial",
    "legalReference": "NIST SP 800-41 Rev. 1, cortafuegos y políticas, política de filtrado de tráfico",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  }
]
