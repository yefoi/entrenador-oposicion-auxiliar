import type { Question } from '../../domain/types.ts'

export const banco2026Bloque3: Question[] = [
  {
    "id": "B3-T01-Q31",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En una organización cada empleado puede supervisar a otros empleados. ¿Qué tipo de relación del modelo entidad-relación se usa al conectar EMPLEADO consigo misma?",
    "options": [
      "Una entidad asociativa obligatoria",
      "Una relación recursiva",
      "Una especialización disjunta",
      "Una relación ternaria"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La autorrelación puede representarse sin crear una entidad asociativa independiente.",
      "",
      "Supervisar no divide a los empleados en subtipos excluyentes.",
      "Solo hay un tipo de entidad y no tres participantes en cada vínculo."
    ],
    "explanation": "La misma entidad interviene con los papeles de superior y subordinado.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, relaciones recursivas",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q32",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En el modelo conceptual se desglosa Dirección en calle, número y municipio. ¿Qué clase de atributo es Dirección por esa estructura?",
    "options": [
      "Compuesto",
      "Identificador",
      "Derivado",
      "Multivaluado"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "No se ha indicado que la dirección distinga de forma única a la entidad.",
      "La descomposición no exige calcular la dirección desde otros datos.",
      "Tener varias partes no supone que una persona tenga varias direcciones."
    ],
    "explanation": "Puede descomponerse en atributos más simples con significado propio.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, atributos compuestos",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q33",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En una tabla se guardan varios teléfonos como un grupo repetido en una misma celda, aunque se consultan por separado. ¿Qué forma normal exige eliminar ese grupo ya en el primer paso?",
    "options": [
      "Segunda forma normal",
      "Forma normal de Boyce-Codd",
      "Tercera forma normal",
      "Primera forma normal"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Añade condiciones sobre dependencias parciales de claves candidatas.",
      "Impone condiciones sobre determinantes y no es el primer paso descrito.",
      "Trata dependencias que persisten después de establecer la segunda forma normal.",
      ""
    ],
    "explanation": "Cada posición de la relación debe contener un valor del dominio que se considera atómico en ese diseño.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 12, primera forma normal",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q34",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Para cada expediente pueden registrarse varias etiquetas distintas y se deben buscar por separado. ¿Qué representación relacional evita fijar un máximo de etiquetas?",
    "options": [
      "Una columna con etiquetas separadas por comas",
      "Una relación con pares de expediente y etiqueta",
      "Tres columnas de etiqueta dentro de expediente",
      "Una clave de etiqueta única por expediente"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Empaquetarlas dificulta consultar y restringir cada etiqueta como dato individual.",
      "",
      "Un cuarto valor obligaría a modificar la estructura de la tabla.",
      "Limitaría la asociación a una sola etiqueta por cada expediente."
    ],
    "explanation": "Cada valor ocupa una fila identificada por la combinación y se permiten tantas etiquetas como hagan falta.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, atributos multivaluados",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q35",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Cada persona puede tener como máximo una tarjeta. Cada tarjeta pertenece obligatoriamente a una persona. Además de una clave externa, ¿qué restricciones requiere persona_id en TARJETA?",
    "options": [
      "NOT NULL y un índice no único",
      "UNIQUE con admisión de nulos",
      "NOT NULL y UNIQUE",
      "DEFAULT con una clave externa opcional"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Hace obligatorio el titular, pero acepta varias tarjetas para el mismo identificador.",
      "Permitiría registrar una tarjeta sin titular.",
      "",
      "Un valor por defecto no impide repetir titulares ni introducir nulos explícitos."
    ],
    "explanation": "NOT NULL obliga a identificar al titular y UNIQUE impide asociar una segunda tarjeta a esa persona.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, restricciones de integridad, apartado 5.5.5, claves externas",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-constraints.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q36",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En una relación se cumplen código postal → zona y zona → tarifa. ¿Qué dependencia se deduce por transitividad?",
    "options": [
      "Zona → código postal",
      "Tarifa → código postal",
      "Código postal → tarifa",
      "Tarifa → zona"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "No se ha exigido que las zonas contengan un solo código.",
      "Varios códigos pueden tener la misma tarifa sin infringir las premisas.",
      "",
      "Una tarifa compartida por distintas zonas es compatible con los datos."
    ],
    "explanation": "Determinar la zona permite determinar de forma indirecta la tarifa de cada código postal.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, axioma de transitividad",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q37",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "La tabla DETALLE referencia a CABECERA. Cada detalle debe desaparecer automáticamente al borrar su cabecera. ¿Qué acción se especifica en la clave externa?",
    "options": [
      "ON DELETE CASCADE",
      "ON DELETE SET NULL",
      "ON UPDATE CASCADE",
      "ON DELETE RESTRICT"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Conservaría el detalle y pondría a nulo la referencia si es posible.",
      "Propaga cambios de la clave referenciada, no el borrado.",
      "Impediría eliminar la cabecera que aún tiene detalles."
    ],
    "explanation": "La eliminación del registro referenciado se propaga a los detalles que lo apuntan.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, restricciones de integridad, apartado 5.5.5, acciones referenciales",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-constraints.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q38",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En ALUMNO, tanto el número de matrícula como el correo institucional son únicos y obligatorios por separado. ¿Cómo se clasifica la pareja formada por ambos?",
    "options": [
      "Dependencia multivaluada",
      "Superclave no mínima",
      "Clave candidata compuesta",
      "Clave externa compuesta"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La pregunta es sobre identificación única y no sobre conjuntos de valores independientes.",
      "",
      "No cumple la minimalidad necesaria para ser candidata.",
      "No se especifica que la pareja haga referencia a otra relación."
    ],
    "explanation": "La pareja identifica cada fila, pero basta uno de sus componentes para hacerlo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, claves candidatas",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q39",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Si se sabe que A determina B, ¿qué dependencia resulta de añadir el atributo C a ambos lados por la regla de aumento?",
    "options": [
      "C → AB",
      "A → BC",
      "AC → BC",
      "BC → AC"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El aumento no elimina A del determinante original.",
      "Añadir C solo al lado derecho no está justificado por la premisa.",
      "",
      "Intercambiar los lados requeriría una dependencia inversa no dada."
    ],
    "explanation": "Ampliar determinante y determinado con el mismo conjunto conserva la dependencia original.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, axioma de aumento",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q40",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Una relación en primera forma normal tiene como única clave candidata ID. Se cumplen ID → sede, sede → ciudad y una sede admite muchos ID. ¿Qué nivel máximo alcanza entre 1FN, 2FN, 3FN y BCNF?",
    "options": [
      "Tercera forma normal",
      "Primera forma normal",
      "Forma normal de Boyce-Codd",
      "Segunda forma normal"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Ciudad depende de sede, que no identifica toda la fila.",
      "Al ser la única clave simple también se alcanza la segunda.",
      "El determinante sede no es una superclave de la relación.",
      ""
    ],
    "explanation": "La clave simple evita dependencias parciales. Sede determina un atributo no primo sin ser superclave, lo que vulnera 3FN.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 12, segunda y tercera formas normales",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q41",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Sea R(A,B,C,D) con las únicas dependencias básicas A → B y BC → D. ¿Cuál de los siguientes conjuntos es una clave candidata?",
    "options": [
      "AC",
      "BC",
      "ACD",
      "AB"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se alcanza D, pero falta un modo de obtener A.",
      "Identifica la fila, pero D ya se deduce de AC y sobra.",
      "La combinación no permite derivar el atributo C."
    ],
    "explanation": "A aporta B y, con C, permite obtener D. Ni A ni C pueden deducirse de otros atributos.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, cierre por transitividad y aumento",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T01-Q42",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En R(A,B,C) se cumplen AB → C y C → B. Se sabe que AB y AC son claves candidatas y que C no es superclave. ¿Qué dependencia impide alcanzar la forma normal de Boyce-Codd?",
    "options": [
      "AC → B",
      "AB → C",
      "AB → A",
      "C → B"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "AC también es clave candidata y puede determinar B.",
      "El determinante AB es una clave candidata y satisface la condición.",
      "Es una dependencia trivial porque A ya está contenido en AB.",
      ""
    ],
    "explanation": "C determina de forma no trivial un atributo sin identificar la tupla completa.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 12, condición de Boyce-Codd",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q31",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se declara «int a = 17, b = 5;». ¿Qué valor tiene la expresión a / b?",
    "options": [
      "4",
      "3,4",
      "2",
      "3"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La división entera no redondea el resultado hacia arriba.",
      "Ese sería el cociente real si se usara división en coma flotante.",
      "Es el resto de dividir 17 entre 5.",
      ""
    ],
    "explanation": "Los dos operandos son enteros, así que se descarta la parte fraccionaria del cociente.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.17.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q32",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se declara «int[] notas = {6, 8, 9};». ¿Qué valor devuelve notas.length?",
    "options": [
      "23",
      "9",
      "3",
      "2"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Es la suma de las tres notas, ajena a la propiedad length.",
      "Es el contenido del último elemento del array.",
      "",
      "El índice final es 2, pero se empieza a contar en cero."
    ],
    "explanation": "La longitud de un array es el número de componentes que contiene.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 10.7",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q33",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int cupo = 4, usados = 4; boolean libre = usados < cupo;». ¿Qué valor se asigna a libre?",
    "options": [
      "null",
      "false",
      "0 de tipo int",
      "true"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Un valor primitivo boolean no representa una referencia nula.",
      "",
      "La comparación produce un booleano y no un número entero.",
      "La igualdad solo serviría para una comparación menor o igual."
    ],
    "explanation": "La comparación estricta da falso porque ambas cantidades valen cuatro.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.20.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q34",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int x = 4; int y = x++; int z = ++x;». ¿Cuánto valen y y z al terminar?",
    "options": [
      "y vale 5 y z vale 5",
      "y vale 5 y z vale 6",
      "y vale 4 y z vale 5",
      "y vale 4 y z vale 6"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Los dos incrementos sí cambian x y el primero devuelve el valor anterior.",
      "El incremento posfijo no entrega el cinco a la primera asignación.",
      "Se ha ignorado el nuevo incremento previo a asignar z.",
      ""
    ],
    "explanation": "El primer incremento devuelve el valor anterior y deja x en 5. El segundo incrementa antes de devolverlo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 15.14.2 y 15.15.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q35",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int s = 0; for (int i = 1; i <= 5; i++) { if (i == 3) continue; s += i; }». ¿Cuánto vale s?",
    "options": [
      "12",
      "3",
      "7",
      "15"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esa suma correspondería a terminar el bucle mediante break al llegar a tres.",
      "Es el subtotal justo antes de ejecutar la iteración con i igual a cinco.",
      "Es la suma completa, incluidos los tres que se omiten."
    ],
    "explanation": "Se suman 1, 2, 4 y 5 porque continue omite el resto de la iteración con i igual a 3.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 14.14 y 14.16",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q36",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se declara «String s = 2 + 3 + \"4\" + 5;». ¿Qué texto contiene s?",
    "options": [
      "2345",
      "14",
      "545",
      "59"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Concatenaría también los dos primeros números pese a que aún no interviene una cadena.",
      "Trata el literal de texto como si fuera el número cuatro.",
      "",
      "Agrupa erróneamente el último 4 y el 5 en una suma numérica."
    ],
    "explanation": "La primera suma es numérica y produce 5. Después se concatenan los textos 4 y 5.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.18.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q37",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int n = 20, pasos = 0; while (n > 1) { n /= 2; pasos++; }». ¿Cuántas iteraciones se completan?",
    "options": [
      "4",
      "3",
      "5",
      "10"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Con tres iteraciones n aún vale 2 y se vuelve a entrar.",
      "Se ha contado una división adicional cuando n ya vale 1.",
      "Dividir entre dos en cada paso no equivale a restar dos."
    ],
    "explanation": "Los valores de n después de dividir son 10, 5, 2 y 1, momento en que termina el bucle.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 14.12",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q38",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "Un programa Java 21 procesa una variación negativa con «int saldo = -23, lote = 6; int resto = saldo % lote;». ¿Qué valor queda en resto?",
    "options": [
      "−3",
      "−5",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Este es el valor de la división entera, no el del operador de resto.",
      "",
      "Solo habría resto cero si el saldo fuera múltiplo exacto de seis.",
      "Sería el residuo no negativo tras redondear el cociente hacia menos infinito."
    ],
    "explanation": "El cociente entero es −3. Al restar de −23 el producto de −3 por 6 se obtiene −5, con el signo del dividendo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.17.3",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q39",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se declara «record Punto(int x, int y) {}» y se crea «Punto p = new Punto(3, 5);». ¿Qué expresión accede mediante el método generado para el componente y?",
    "options": [
      "p.getY()",
      "p.y(5)",
      "p.component2()",
      "p.y()"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La convención de JavaBeans no genera este nombre en un record.",
      "El método de acceso generado no recibe argumentos.",
      "El compilador de Java no crea accesores numerados para los componentes.",
      ""
    ],
    "explanation": "Un record declara un método de acceso con el mismo nombre que cada componente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.10",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q40",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En una clase Java 21 se define «static int f(int n) { return n <= 1 ? 1 : n + f(n - 2); }». ¿Qué devuelve f(6)?",
    "options": [
      "21",
      "7",
      "13",
      "12"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Corresponde a sumar los enteros de 1 a 6, pero el paso es de dos.",
      "La llamada f(4) no devuelve directamente uno y sigue descendiendo.",
      "",
      "Se ha tomado cero en vez de uno como resultado de la llamada base."
    ],
    "explanation": "Las llamadas suman 6, 4 y 2, más el valor base de f(0), que es 1.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 15.7.1 y 15.12.4",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q41",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «byte b = 127; b += 2;». ¿Qué valor acaba almacenado en b?",
    "options": [
      "−127",
      "1",
      "129",
      "−128"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Descartar el bit de signo no equivale a conservar los ocho bits bajos.",
      "Ese entero excede el máximo positivo representable en un byte con signo.",
      "Se obtendría al incrementar solo una unidad desde 127."
    ],
    "explanation": "La asignación compuesta convierte 129 de nuevo a byte. Los ocho bits inferiores representan menos ciento veintisiete.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 5.1.3 y JLS 15.26.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-5.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T02-Q42",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se declara «int x = 0b101101; int y = (x >>> 2) & 0b111;». ¿Qué valor decimal tiene y?",
    "options": [
      "5",
      "3",
      "7",
      "11"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Serían los tres bits bajos del valor sin desplazar.",
      "",
      "Ese valor corresponde a la máscara independiente del operando.",
      "Es el resultado del desplazamiento antes de aplicar la máscara."
    ],
    "explanation": "Desplazar 101101 dos posiciones a la derecha da 1011. Conservar sus tres bits bajos deja 011.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 15.19 y 15.22.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q31",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La tabla avisos tiene una columna entera prioridad. ¿Qué cláusula SQL ordena primero los valores numéricos más altos, si no hay nulos?",
    "options": [
      "ORDER BY prioridad ASC",
      "GROUP BY prioridad",
      "ORDER BY prioridad",
      "ORDER BY prioridad DESC"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "ASC coloca antes las cantidades menores.",
      "Agrupa por prioridad sin garantizar un orden de presentación.",
      "Para enteros se aplica por defecto orden ascendente.",
      ""
    ],
    "explanation": "DESC especifica el sentido descendente de la ordenación.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, SELECT, cláusula ORDER BY",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-select.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q32",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL 18 existe un procedimiento almacenado sin parámetros llamado cerrar_periodo. ¿Cómo se invoca directamente en SQL?",
    "options": [
      "CALL cerrar_periodo()",
      "SELECT cerrar_periodo()",
      "EXECUTE cerrar_periodo",
      "PERFORM cerrar_periodo()"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esta expresión espera una función que pueda intervenir en una consulta.",
      "En SQL de PostgreSQL, EXECUTE ejecuta una sentencia preparada.",
      "PERFORM es una instrucción propia de PL/pgSQL para descartar el resultado de una consulta."
    ],
    "explanation": "CALL es la sentencia para invocar un procedimiento ya definido.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, CALL, sentencia CALL",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-call.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q33",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En SQL, ¿qué valor devuelve COALESCE(NULL, 0, 7)?",
    "options": [
      "0",
      "Un error de tipos",
      "7",
      "NULL"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Los dos enteros permiten determinar un tipo común para la expresión.",
      "El siete solo se alcanzaría si el segundo argumento también fuera nulo.",
      "Un primer argumento nulo no impide examinar los siguientes."
    ],
    "explanation": "Devuelve el primer argumento no nulo. Cero es un valor y no equivale a NULL.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, expresiones condicionales, apartado 9.18.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-conditional.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q34",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La columna entera dias de una tabla contiene 2, NULL y 6. ¿Qué resultado numérico produce AVG(dias) sobre las tres filas?",
    "options": [
      "8",
      "2,67 aproximadamente",
      "4",
      "NULL"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Es la suma de los valores no nulos, previa a calcular la media.",
      "Ese cálculo incluye en el divisor la fila cuyo valor es nulo.",
      "",
      "Se requiere que no haya ningún valor no nulo para obtener ese resultado aquí."
    ],
    "explanation": "El promedio ignora el nulo y divide la suma ocho entre los dos valores presentes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, funciones de agregación, apartado 9.21",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-aggregate.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q35",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "Se tienen dos consultas compatibles A y B. ¿Qué operación devuelve las filas distintas de A que también están presentes en B?",
    "options": [
      "UNION ALL",
      "INTERSECT",
      "UNION",
      "EXCEPT"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Concatena los resultados y conserva las repeticiones.",
      "",
      "Incluye también las filas que solo aparecen en uno de los resultados.",
      "Retiene las filas de la primera consulta que faltan en la segunda."
    ],
    "explanation": "La intersección selecciona elementos comunes y elimina duplicados salvo que se indique ALL.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, combinación de consultas, apartado 7.4",
    "sourceUrl": "https://www.postgresql.org/docs/18/queries-union.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q36",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La tabla tareas(id, estado) tiene cuatro filas, con estados «abierta», «cerrada», «abierta» y NULL. Sin disparadores, ¿cuántas borra DELETE FROM tareas WHERE estado <> 'cerrada'?",
    "options": [
      "Cuatro",
      "Dos",
      "Tres",
      "Una"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La condición impide borrar tanto la cerrada como la de estado nulo.",
      "",
      "Se ha contado el nulo como si fuera distinto en una comparación ordinaria.",
      "Se eliminaría una sola fila al comparar por igualdad con cerrada."
    ],
    "explanation": "Las dos abiertas cumplen la comparación. La fila nula produce desconocido y WHERE solo selecciona verdadero.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, DELETE, cláusula WHERE",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-delete.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q37",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "Un disparador AFTER UPDATE FOR EACH STATEMENT está activo en una tabla de PostgreSQL. Una sentencia UPDATE termina correctamente y afecta a cero filas. ¿Cuántas veces se invoca ese disparador?",
    "options": [
      "Cero veces",
      "Dos veces",
      "Una vez por columna indicada",
      "Una vez"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Ese resultado correspondería a un disparador por fila.",
      "Solo se ha definido un momento de ejecución posterior y una sentencia.",
      "La lista de columnas no multiplica un disparador por sentencia.",
      ""
    ],
    "explanation": "La ejecución por sentencia ocurre incluso cuando el filtro no localiza filas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, CREATE TRIGGER, ejecución por sentencia",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-createtrigger.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q38",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En una función de disparador de fila PL/pgSQL que procesa un DELETE, ¿qué registro contiene la fila que se está eliminando?",
    "options": [
      "TG_OP",
      "NEW",
      "OLD",
      "TG_ARGV"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Indica el nombre de la operación que activó el disparador.",
      "En un borrado no hay fila nueva y ese registro es nulo.",
      "",
      "Almacena los argumentos configurados para la función disparadora."
    ],
    "explanation": "OLD conserva los valores anteriores de la fila en operaciones de borrado y actualización.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, funciones disparadoras de PL/pgSQL, apartado 41.10.1",
    "sourceUrl": "https://www.postgresql.org/docs/18/plpgsql-trigger.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q39",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL se consulta una jerarquía de profundidad desconocida, sin ciclos, con una expresión común que se referencia a sí misma. ¿Qué inicio de sentencia lo habilita?",
    "options": [
      "WITH ORDINALITY",
      "GROUP BY ROLLUP",
      "WITH RECURSIVE",
      "SELECT DISTINCT ON"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Añade numeración a las filas producidas por una función en FROM.",
      "Genera conjuntos de agrupación para subtotales jerárquicos predefinidos.",
      "",
      "Elige una fila por grupo de expresiones repetidas y no habilita autorreferencias."
    ],
    "explanation": "Permite construir una expresión común recursiva desde un término inicial y otro recursivo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, WITH, apartado 7.8.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/queries-with.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q40",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL, ¿qué valor lógico produce la expresión 4 NOT IN (1, 2, NULL)?",
    "options": [
      "Desconocido (NULL)",
      "Falso (FALSE)",
      "Verdadero (TRUE)",
      "Error de sintaxis"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Sería falso si se encontrara un cuatro entre los elementos.",
      "Ignorar el nulo convertiría erróneamente la ausencia de coincidencias en certeza.",
      "La lista con dos enteros y un nulo es una expresión admitida."
    ],
    "explanation": "No hay una coincidencia, pero la comparación con NULL es desconocida y evita concluir que el 4 está ausente.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, expresiones de subconsulta, apartado 9.24.3",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-subquery.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q41",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La tabla notas(puntos) contiene 90, 90, 80 y 70. Para la fila de 80, ¿qué devuelve RANK() OVER (ORDER BY puntos DESC)?",
    "options": [
      "1",
      "2",
      "4",
      "3"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Las dos filas con 90 quedan delante de la de 80.",
      "El segundo rango sin huecos se obtendría con DENSE_RANK.",
      "El cuarto rango de esta lista corresponde a 70.",
      ""
    ],
    "explanation": "Dos filas empatan en el primer puesto y el rango siguiente salta al tercero.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, funciones de ventana, apartado 9.22",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-window.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T03-Q42",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL hay tres oficinas. La primera tiene dos avisos abiertos, la segunda uno cerrado y la tercera carece de avisos. Un LEFT JOIN parte de oficinas y filtra avisos abiertos en ON junto con la igualdad de oficina. Sin más filtros, ¿cuántas filas se devuelven?",
    "options": [
      "Cinco",
      "Cuatro",
      "Tres",
      "Dos"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El aviso cerrado no añade otra fila además de la fila preservada de su oficina.",
      "",
      "Unir no agrupa automáticamente las dos coincidencias de la primera oficina.",
      "Solo quedarían las coincidencias abiertas con un filtro equivalente aplicado en WHERE."
    ],
    "explanation": "La primera oficina aporta dos coincidencias y cada una de las otras dos conserva una fila ampliada con nulos.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, SELECT, cláusulas FROM y WHERE",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-select.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q31",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una asociación UML muestra 0..1 en el extremo de Tutor visto desde Alumno. ¿Cuántos tutores admite para un alumno?",
    "options": [
      "Cero o más",
      "Cero o uno",
      "Uno o más",
      "Exactamente uno"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Aquí el límite superior está fijado expresamente en uno.",
      "",
      "Esa multiplicidad exigiría un límite inferior de uno y superior ilimitado.",
      "El mínimo no es uno, por lo que la asociación es opcional."
    ],
    "explanation": "El límite inferior cero permite que falte el tutor y el superior impide asignar más de uno.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 7.8.8, multiplicidad",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q32",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En Java 21, ¿qué modificador declara un campo que pertenece a la clase y se comparte entre sus instancias?",
    "options": [
      "final",
      "volatile",
      "static",
      "private"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Restringe la reasignación del campo, no determina a quién pertenece.",
      "Establece garantías de visibilidad entre hilos para el campo.",
      "",
      "Regula la visibilidad del miembro dentro de su ámbito."
    ],
    "explanation": "Hay una variable de clase compartida en lugar de una copia de campo por objeto.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.3.1.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q33",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En un diagrama de clases UML, ¿hacia dónde apunta el triángulo hueco de una generalización entre Vehículo y Turismo?",
    "options": [
      "Hacia la instancia creada en último lugar",
      "Hacia Turismo, el clasificador específico",
      "Hacia Vehículo, el clasificador general",
      "Hacia una clase de asociación intermedia"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La notación entre clases no codifica el orden de creación de objetos.",
      "El clasificador especializado se sitúa en el origen de la generalización.",
      "",
      "La generalización no necesita una clase que represente el vínculo."
    ],
    "explanation": "La punta de la relación apunta al tipo del que se especializa Turismo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 9.2, generalización",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q34",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En una clase Java 21 existe el método «int leer(int dato)». ¿Qué otra declaración de método con cuerpo permite sobrecarga válida?",
    "options": [
      "int leer(int valor)",
      "int leer(long dato)",
      "void leer(int dato)",
      "long leer(int dato)"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Cambiar el nombre del argumento deja intacta la firma del método.",
      "",
      "La ausencia de valor de retorno tampoco diferencia la lista de parámetros.",
      "El tipo devuelto no distingue dos firmas con parámetros idénticos."
    ],
    "explanation": "La lista de parámetros cambia al reemplazar int por long.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.4.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q35",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Al presentar una solicitud se ejecuta obligatoriamente el comportamiento reutilizable «Validar identidad». ¿Qué relación UML inserta ese comportamiento como parte del caso base?",
    "options": [
      "«extend» de Validar a Presentar",
      "«include» de Validar a Presentar",
      "Generalización de Presentar a Validar",
      "«include» de Presentar a Validar"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Una extensión añade comportamiento en puntos de extensión del caso independiente.",
      "Invierte cuál de los casos necesita la funcionalidad del otro.",
      "No se describe que presentar sea una especialización de validar.",
      ""
    ],
    "explanation": "El caso base incluye el comportamiento del caso al que apunta la dependencia.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 18.1.3.3, Include",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q36",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En una actividad UML se quiere dividir un único flujo en dos flujos concurrentes. ¿Qué nodo es adecuado?",
    "options": [
      "MergeNode",
      "DecisionNode",
      "ForkNode",
      "JoinNode"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Combina caminos alternativos sin sincronizarlos.",
      "Determina una rama según condiciones y no inicia las dos en paralelo.",
      "",
      "Sincroniza flujos entrantes en vez de iniciar ramas concurrentes."
    ],
    "explanation": "Una bifurcación distribuye el flujo entrante a varias ramas que pueden avanzar concurrentemente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, capítulo 15, nodos de control",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q37",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una clase Java concreta hereda de dos interfaces independientes un método default con firma idéntica y cuerpos distintos. Sin método heredado de una superclase que lo resuelva, ¿qué debe hacer?",
    "options": [
      "Confiar en la primera interfaz de la lista",
      "Añadir una sobrecarga con otro parámetro",
      "Confiar en la última interfaz de la lista",
      "Sobrescribir el método para resolver el conflicto"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El orden en implements no establece prioridad entre implementaciones.",
      "Otra firma deja sin resolver el conflicto de la firma original.",
      "Java tampoco elige automáticamente la interfaz situada al final.",
      ""
    ],
    "explanation": "La clase debe aportar una implementación que elimine la ambigüedad entre los métodos predeterminados.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 9.4.1.3",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q38",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "¿Qué representa una línea de vida en una interacción UML?",
    "options": [
      "Una restricción de multiplicidad de clase",
      "Un participante individual de la interacción",
      "Una colección completa de casos de uso",
      "Una transición entre estados del objeto"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La multiplicidad limita cantidades y no representa al participante.",
      "",
      "Los casos de uso describen comportamientos ofrecidos por el sistema.",
      "Una transición conecta estados en una máquina de estados."
    ],
    "explanation": "Permite situar los eventos y mensajes relativos a un participante concreto.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 17.3.3.1",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q39",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una biblioteca Java 21 quiere permitir únicamente subclases directas autorizadas de una clase base. ¿Qué modificador expresa esa restricción sin prohibir la herencia?",
    "options": [
      "sealed",
      "non-sealed",
      "abstract",
      "final"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Relaja la restricción de herencia recibida de un supertipo sellado.",
      "Impide instanciar directamente la clase pero no cierra el conjunto de subclases.",
      "Impediría crear cualquier subclase, incluidas las autorizadas."
    ],
    "explanation": "Una clase sellada delimita el conjunto de subclases directas permitidas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.1.1.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q40",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En Java 21, la clase Base define «public Number valor()». ¿Qué cabecera puede sobrescribir ese método de instancia en una subclase, con un cuerpo adecuado y sin nuevas excepciones?",
    "options": [
      "public Object valor()",
      "public static Number valor()",
      "protected Number valor()",
      "public Integer valor()"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Object amplía el tipo devuelto respecto a Number, en lugar de especializarlo.",
      "Un método estático no puede sustituir así a un método de instancia.",
      "Reducir de public a protected la visibilidad de la sobrescritura es ilegal.",
      ""
    ],
    "explanation": "Integer es un subtipo de Number y el retorno covariante mantiene el acceso público.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 8.4.8 y 8.4.8.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q41",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En una interacción UML, dos secuencias pueden intercalarse siempre que se conserve el orden de cada operando. ¿Qué operador de fragmento combinado expresa esta semántica?",
    "options": [
      "par",
      "opt",
      "strict",
      "alt"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La opción describe un único comportamiento que puede ejecutarse o no.",
      "La secuenciación estricta completa un operando antes de pasar al siguiente.",
      "El operador alternativo escoge entre operandos mediante guardas."
    ],
    "explanation": "La combinación paralela admite intercalados que conservan las restricciones de orden internas de cada operando.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, capítulo 17, fragmentos combinados",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T04-Q42",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En Java 21 una clase tiene «static String tipo(Object x)» y «static String tipo(String x)». Con «Object dato = \"TAI\";», ¿qué sobrecarga selecciona la llamada tipo(dato)?",
    "options": [
      "La que recibe Object",
      "La que recibe String",
      "Se produce una ambigüedad de compilación",
      "Ambas, de general a específica"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El tipo concreto del objeto no redefine la selección estática de esta sobrecarga.",
      "La conversión implícita de Object a String no es aplicable, por lo que queda una firma.",
      "Una invocación selecciona una firma aplicable y no ejecuta una cadena de sobrecargas."
    ],
    "explanation": "La resolución de la sobrecarga usa el tipo declarado de la expresión, que es Object.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.12, selección de métodos",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q31",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En Jakarta REST 4.0, una petición llega a /tramites?estado=abierto. ¿Qué anotación permite inyectar el valor abierto desde la consulta?",
    "options": [
      "@PathParam(\"estado\")",
      "@QueryParam(\"estado\")",
      "@CookieParam(\"estado\")",
      "@HeaderParam(\"estado\")"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se emplea con una variable incluida en la plantilla de la ruta.",
      "",
      "Extraería el contenido de una cookie del mismo nombre.",
      "Buscaría el valor en una cabecera de la petición."
    ],
    "explanation": "Lee el parámetro estado situado tras el signo de interrogación de la URI.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Jakarta RESTful Web Services 4.0, parámetros de una petición",
    "sourceUrl": "https://jakarta.ee/specifications/restful-ws/4.0/jakarta-restful-ws-spec-4.0",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q32",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "¿Qué anotación de Jakarta Persistence identifica el atributo de versión usado en el control de concurrencia optimista?",
    "options": [
      "@Transient",
      "@Id",
      "@Version",
      "@GeneratedValue"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Excluye un atributo del estado persistente.",
      "La clave de entidad distingue objetos persistentes y no identifica su revisión.",
      "",
      "Configura la generación de valores para una clave primaria."
    ],
    "explanation": "El proveedor utiliza ese valor para detectar que otra transacción modificó la entidad.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, anotación Version",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q33",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En Blazor, ¿qué extensión usa normalmente el archivo que define el marcado y la lógica de un componente Razor?",
    "options": [
      ".razor",
      ".resx",
      ".csproj",
      ".cshtml"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se usa para almacenar recursos de la aplicación.",
      "Describe el proyecto de compilación de C#.",
      "Es habitual en vistas MVC y páginas Razor, distintas del archivo de componente Blazor."
    ],
    "explanation": "El archivo de componente combina marcado Razor con las directivas y el código C# correspondiente.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, componentes Razor de ASP.NET Core, componentes Razor",
    "sourceUrl": "https://learn.microsoft.com/es-es/aspnet/core/blazor/components/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q34",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Un componente CDI debe compartir una instancia durante la misma petición HTTP y usar otra en la siguiente petición independiente. ¿Qué ámbito se ajusta?",
    "options": [
      "@RequestScoped",
      "@Dependent",
      "@SessionScoped",
      "@ApplicationScoped"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Su ciclo depende del objeto que lo recibe, no garantiza una instancia compartida por petición.",
      "El contexto de sesión puede abarcar varias peticiones de la misma persona.",
      "Se comparte a escala de la aplicación y no se renueva en cada petición."
    ],
    "explanation": "El contexto de solicitud delimita la vida de esa instancia compartida dentro de la petición.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Contexts and Dependency Injection 4.1, ámbito de petición",
    "sourceUrl": "https://jakarta.ee/specifications/cdi/4.1/jakarta-cdi-spec-4.1.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q35",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Se consulta un listado de entidades en EF Core para mostrarlo sin modificarlo. ¿Qué operador desactiva expresamente el seguimiento de esa consulta?",
    "options": [
      "AsTracking()",
      "Include()",
      "AsNoTracking()",
      "OrderBy()"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Solicita justo el comportamiento de seguimiento.",
      "Configura la carga de relaciones junto con las entidades consultadas.",
      "",
      "Ordena los elementos por una clave sin alterar la política de seguimiento."
    ],
    "explanation": "Evita que el contexto incorpore las entidades obtenidas a su mecanismo ordinario de seguimiento.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, seguimiento de consultas en EF Core, consultas sin seguimiento",
    "sourceUrl": "https://learn.microsoft.com/es-es/ef/core/querying/tracking",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q36",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En ASP.NET Core, con un ámbito ordinario por solicitud, ¿qué registro reutiliza el servicio al resolverlo dos veces dentro del mismo ámbito y lo renueva al siguiente?",
    "options": [
      "AddScoped",
      "AddTransient",
      "AddSingleton",
      "AddOptions"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Normalmente crea otra instancia en cada resolución.",
      "Mantiene la misma instancia para ámbitos de solicitudes distintas.",
      "Configura servicios de opciones y no designa esa duración de la dependencia."
    ],
    "explanation": "El contenedor crea una instancia por ámbito y la comparte durante esa solicitud.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, duración de los servicios en .NET, servicios con ámbito",
    "sourceUrl": "https://learn.microsoft.com/es-es/dotnet/core/extensions/dependency-injection/service-lifetimes",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q37",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Un equipo modifica el modelo de EF Core y necesita versionar el cambio del esquema conservando los datos ya existentes. ¿Qué mecanismo genera cambios incrementales revisables?",
    "options": [
      "La proyección de resultados LINQ",
      "La detección automática de cambios",
      "La carga diferida de navegaciones",
      "Las migraciones del modelo"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Transforma la forma del resultado de lectura y no cambia la estructura persistente.",
      "Compara el estado de entidades seguidas para guardar cambios de datos.",
      "Difiere consultas de relaciones hasta que se accede a ellas.",
      ""
    ],
    "explanation": "Las migraciones describen operaciones de evolución del esquema y pueden revisarse antes de aplicarlas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, migraciones de EF Core, introducción a las migraciones",
    "sourceUrl": "https://learn.microsoft.com/es-es/ef/core/managing-schemas/migrations/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q38",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una entidad gestionada en Jakarta Persistence debe dejar de estar asociada al contexto sin que se programe su borrado. ¿Qué operación individual corresponde?",
    "options": [
      "flush",
      "refresh",
      "detach",
      "remove"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Sincroniza los cambios pendientes del contexto con la base de datos.",
      "Recarga los datos de la entidad gestionada desde la base.",
      "",
      "Solicita la eliminación de la entidad persistente."
    ],
    "explanation": "La operación separa esa instancia del contexto y deja de seguir sus modificaciones posteriores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, ciclo de vida de entidades, detach",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q39",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una acción ASP.NET Core tiene el único atributo [Authorize(Roles = \"Gestor,Auditor\")]. Con autenticación válida y sin otras políticas restrictivas, ¿qué roles bastan?",
    "options": [
      "Gestor y Auditor simultáneamente",
      "Gestor o Auditor, con cualquiera de ellos es suficiente",
      "Cualquier rol definido por la aplicación",
      "El rol literal que incluye la coma"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Para exigir ambos se pueden combinar requisitos separados, no esta lista única.",
      "",
      "El atributo restringe expresamente la autorización a los roles enumerados.",
      "La coma actúa como separador y no forma parte del nombre de un rol."
    ],
    "explanation": "Los roles separados por comas dentro del mismo atributo representan alternativas admitidas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, autorización basada en roles en ASP.NET Core, comprobaciones de autorización basadas en roles",
    "sourceUrl": "https://learn.microsoft.com/es-es/aspnet/core/security/authorization/roles",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q40",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En una relación OneToMany con orphanRemoval=true, se retira de la colección gestionada un hijo persistente gestionado y de propiedad privada. ¿Qué sucede al sincronizar el contexto con la base?",
    "options": [
      "Se elimina la entidad propietaria de la colección",
      "Se insertan copias de los hijos restantes",
      "Se revierte la colección al estado cargado",
      "Se aplica la eliminación del hijo huérfano"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La operación de orfandad se aplica al hijo retirado y no al padre.",
      "Retirar un elemento no solicita duplicar los que siguen relacionados.",
      "La sincronización propaga el cambio y no equivale a volver a cargar la entidad.",
      ""
    ],
    "explanation": "El hijo separado de esa relación de propiedad privada se elimina al sincronizar el contexto.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, relaciones OneToMany y orphanRemoval",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q41",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Se invoca merge sobre una entidad separada en un contexto abierto. ¿Qué instancia debe usarse después para trabajar con el estado gestionado?",
    "options": [
      "Una instancia obtenida de otro contexto",
      "La referencia separada original",
      "Una copia creada con el constructor vacío",
      "La referencia devuelta por merge"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El control del estado pertenece al contexto donde se ejecutó merge.",
      "El argumento no se convierte en instancia gestionada por el mero hecho de pasarlo a merge.",
      "Crear otra instancia en memoria no la incorpora al contexto.",
      ""
    ],
    "explanation": "La operación copia el estado en la instancia gestionada que devuelve, mientras la original separada no pasa a estar gestionada.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, operaciones de EntityManager, merge",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T05-Q42",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una consulta LINQ to Objects usa Where sobre una lista de enteros. Se añade a la lista un valor que cumple el filtro antes de la primera enumeración, sin materializar la consulta. ¿Qué se observa al enumerar?",
    "options": [
      "Se lanza un error por modificar durante el recorrido",
      "Aparece también el valor añadido",
      "Se obtiene la lista en su estado inicial",
      "El nuevo valor aparece en la segunda enumeración"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La inserción ocurre antes de comenzar a enumerar y no durante el recorrido.",
      "",
      "Habría que materializar una copia antes del cambio para conservar esa instantánea.",
      "El primer recorrido ya usa la fuente actualizada y aplica el predicado."
    ],
    "explanation": "La ejecución diferida evalúa el filtro al recorrer la fuente, ya modificada antes de empezar.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, operaciones de consulta LINQ en C#, ejecución diferida",
    "sourceUrl": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/get-started/introduction-to-linq-queries",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q31",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "En SOAP 1.2, ¿qué elemento XML constituye la raíz del mensaje?",
    "options": [
      "Envelope",
      "Body",
      "Header",
      "Fault"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El cuerpo es un hijo obligatorio de la envoltura.",
      "La cabecera opcional se sitúa dentro de la envoltura y antes del cuerpo.",
      "El fallo se comunica en el cuerpo cuando procede informar de un error."
    ],
    "explanation": "La envoltura es el elemento exterior que contiene el cuerpo y, cuando existe, la cabecera.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, SOAP 1.2, parte 1, apartado 5.1",
    "sourceUrl": "https://www.w3.org/TR/soap12-part1/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q32",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Una aplicación cliente quiere expresar que prefiere recibir JSON en la respuesta HTTP. ¿Qué cabecera de petición utiliza para negociar ese tipo de medio?",
    "options": [
      "Accept-Language",
      "Accept-Encoding",
      "Content-Type",
      "Accept"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Expresa preferencias de idioma para la representación.",
      "Negocia codificaciones de contenido, por ejemplo, compresión.",
      "Describe el tipo del contenido que se está enviando en el propio mensaje.",
      ""
    ],
    "explanation": "La cabecera enumera los tipos de medio que el cliente prefiere recibir.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 12.5.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q33",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un servicio recibe una petición de generación de informe y la admite para procesarla más tarde. ¿Qué estado HTTP expresa esa aceptación pendiente de ejecución?",
    "options": [
      "204 No Content",
      "206 Partial Content",
      "202 Accepted",
      "201 Created"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Indica que la operación ya se atendió satisfactoriamente sin contenido de respuesta.",
      "Responde a una petición de rangos de una representación.",
      "",
      "Comunica que la petición se ha satisfecho creando uno o más recursos."
    ],
    "explanation": "El servidor ha admitido la operación y el procesamiento todavía no ha concluido.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.3.3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q34",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "En el modelo de WSDL 2.0, ¿qué componente representa el punto concreto de acceso a un servicio mediante un enlace determinado?",
    "options": [
      "Interface Operation",
      "Endpoint",
      "Interface",
      "Binding"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Especifica una interacción abstracta individual y no su dirección de red.",
      "",
      "Agrupa operaciones abstractas y sus intercambios sin fijar una dirección concreta.",
      "Describe detalles de formato y protocolo que distintos extremos pueden usar."
    ],
    "explanation": "Un extremo identifica dónde y mediante qué binding puede accederse al servicio.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WSDL 2.0, parte 1, apartado 2.13.1",
    "sourceUrl": "https://www.w3.org/TR/wsdl20/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q35",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "En un mensaje SOAP 1.2 con cabecera y cuerpo, ¿en qué orden aparecen como hijos directos de la envoltura?",
    "options": [
      "Header anidado dentro de Body",
      "Primero Header y después Body",
      "Primero Body y después Header",
      "Body anidado dentro de Header"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La cabecera es hermana del cuerpo y no una parte de su carga.",
      "",
      "Invierte el orden establecido para ambos elementos.",
      "El contenido principal no se introduce dentro de la cabecera."
    ],
    "explanation": "Si se incluye el elemento de cabecera debe ir antes del cuerpo obligatorio.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, SOAP 1.2, parte 1, apartados 5.2 y 5.3",
    "sourceUrl": "https://www.w3.org/TR/soap12-part1/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q36",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Una API ofrece detalles de errores en el formato JSON definido por la RFC 9457. ¿Qué tipo de medio específico anuncia?",
    "options": [
      "application/problem+json",
      "application/ld+json",
      "application/json-patch+json",
      "application/merge-patch+json"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se utiliza para datos enlazados expresados mediante JSON-LD.",
      "Identifica una secuencia de operaciones de modificación sobre JSON.",
      "Describe un documento de cambios mediante fusión de JSON."
    ],
    "explanation": "Es el tipo registrado para la representación JSON de un documento de detalles de problema.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9457 (Detalles de problemas en las API HTTP), apartado 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9457.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q37",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Con el circuito abierto tras varios fallos de un servicio remoto, ¿qué comportamiento caracteriza al interruptor de circuito antes del tiempo de recuperación?",
    "options": [
      "Reintentar de inmediato cada llamada remota",
      "Transmitir cada petición de forma normal",
      "Rechazar localmente llamadas protegidas al servicio",
      "Enviar tráfico de prueba de forma limitada"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La política de reintentos intenta contactar de nuevo y puede agravar la saturación.",
      "El paso normal de llamadas corresponde al circuito cerrado.",
      "",
      "El sondeo limitado es propio del estado semiabierto."
    ],
    "explanation": "Mientras está abierto, el componente evita seguir presionando a la dependencia que falla.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft, patrón de interruptor de circuito, estados del patrón",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/patterns/circuit-breaker",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q38",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un recurso admite GET y HEAD. El servidor reconoce el método POST pero no lo admite para ese recurso. ¿Qué estado y cabecera corresponden?",
    "options": [
      "501 con Accept",
      "406 con Vary",
      "404 con Location",
      "405 con Allow"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El servidor conoce POST, así que no se trata de funcionalidad no implementada.",
      "La respuesta no depende de la negociación del formato aceptable.",
      "El recurso existe y el problema consiste en el método usado.",
      ""
    ],
    "explanation": "El método no está permitido para ese recurso y Allow enumera los métodos admitidos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.5.6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q39",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "En el establecimiento clásico de WebSocket sobre HTTP/1.1, ¿qué código responde el servidor si acepta cambiar de protocolo?",
    "options": [
      "101 Switching Protocols",
      "200 OK",
      "100 Continue",
      "301 Moved Permanently"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Es un éxito HTTP ordinario y no acredita el cambio en este intercambio HTTP/1.1.",
      "Invita a seguir enviando el cuerpo de una petición.",
      "Redirige a una dirección permanente en vez de aceptar el cambio."
    ],
    "explanation": "El intercambio de apertura usa el mecanismo Upgrade y confirma el cambio con el estado 101.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 6455 (WebSocket), apartado 1.2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc6455.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q40",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Se producen dos errores de la misma clase en peticiones diferentes. En un documento de la RFC 9457, ¿qué miembro permite identificar mediante una URI la ocurrencia concreta?",
    "options": [
      "title",
      "status",
      "instance",
      "type"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ofrece una descripción breve y legible del tipo de problema.",
      "Comunica el código de estado HTTP asociado, que puede repetirse.",
      "",
      "Identifica la clase de problema compartida por distintas ocurrencias."
    ],
    "explanation": "La referencia identifica esa aparición específica del problema y permite distinguirla de otras.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9457 (Detalles de problemas en las API HTTP), apartado 3.1.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9457.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q41",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un cliente intenta modificar un recurso mediante PUT con If-Match. El recurso existe, la etiqueta ha cambiado, la solicitud es válida y no se aplicó antes. ¿Qué respuesta señala el fallo de la precondición?",
    "options": [
      "304 Not Modified",
      "412 Precondition Failed",
      "415 Unsupported Media Type",
      "428 Precondition Required"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La validación de caché en una lectura condicional difiere de esta escritura.",
      "",
      "La representación enviada no ha sido rechazada por su formato.",
      "El cliente sí envió una precondición y el problema es que resulta falsa."
    ],
    "explanation": "La etiqueta ya no satisface la condición de coincidencia para permitir la escritura.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartados 13.1.1 y 15.5.13",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T06-Q42",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un servicio representa sus datos con el objeto JSON {\"a/b\":{\"x~y\":8}}. ¿Qué JSON Pointer identifica el valor 8?",
    "options": [
      "/a~0b/x~1y",
      "/a~1b/x~1y",
      "/a/b/x~0y",
      "/a~1b/x~0y"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Intercambia los escapes de barra y tilde y describe otras claves.",
      "El segundo segmento decodifica una barra donde la clave contiene una tilde.",
      "La barra literal separaría a y b en dos segmentos diferentes.",
      ""
    ],
    "explanation": "En cada segmento la barra se representa por ~1 y la tilde por ~0.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 6901 (JSON Pointer), apartados 3 y 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc6901.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q31",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En un formulario HTML, un botón solo debe abrir un panel mediante JavaScript y carecer de acción de envío o restablecimiento. ¿Qué valor de type conviene declarar explícitamente?",
    "options": [
      "checkbox",
      "submit",
      "reset",
      "button"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es un tipo de input y no un estado válido del elemento button.",
      "Activa el envío del formulario al pulsar el botón.",
      "Restablece los valores predeterminados de los controles.",
      ""
    ],
    "explanation": "El estado de botón genérico no ejecuta una acción propia de envío o reinicio del formulario.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, elementos de formulario, elemento button",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/form-elements.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q32",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Si tres elementos de un documento coinciden con el selector CSS indicado, ¿qué devuelve document.querySelector al utilizar ese selector válido?",
    "options": [
      "La lista de los tres elementos",
      "El último elemento insertado",
      "El primero en el orden del árbol",
      "La cantidad de coincidencias"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Para obtener todas las coincidencias se usaría querySelectorAll.",
      "El orden temporal de inserción no es el criterio de selección.",
      "",
      "Para contar los elementos se necesita consultar la longitud de una colección."
    ],
    "explanation": "El método devuelve la primera coincidencia del selector dentro del ámbito consultado.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, DOM Standard, método querySelector",
    "sourceUrl": "https://dom.spec.whatwg.org/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q33",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En XML 1.0, ¿qué fragmento abre y cierra correctamente el mismo elemento con contenido textual?",
    "options": [
      "<dato>TAI<fin/>",
      "<dato>TAI</dato>",
      "<Dato>TAI</DATO1>",
      "<dato>TAI</datos>"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El elemento vacío fin no cierra el elemento dato abierto.",
      "",
      "El cierre cambia tanto las mayúsculas como el nombre del elemento.",
      "La etiqueta final añade una letra que no figura en la inicial."
    ],
    "explanation": "Las etiquetas de inicio y fin contienen el mismo nombre respetando las mayúsculas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, XML 1.0, quinta edición, apartado 3.1",
    "sourceUrl": "https://www.w3.org/TR/xml/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q34",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Un HTML contiene un script clásico externo con defer y sin async, insertado por el analizador. ¿Cuándo se ejecuta en condiciones normales?",
    "options": [
      "Después del evento load de la ventana",
      "Al encontrar la etiqueta, bloqueando el análisis",
      "En cuanto empieza la descarga del script",
      "Tras analizar el documento y antes de DOMContentLoaded"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La espera de defer no requiere que terminen todos los recursos de la página.",
      "Ese comportamiento corresponde al script clásico ordinario sin aplazamiento.",
      "No puede ejecutarse el recurso antes de obtener su contenido.",
      ""
    ],
    "explanation": "La ejecución se aplaza hasta terminar el análisis y precede al evento DOMContentLoaded.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, elementos de script, elemento script, atributo defer",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/scripting.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q35",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Al enviar un formulario HTML hay un control de texto habilitado con nombre a y valor 1 y otro con nombre b, valor 2 y disabled. Sin más controles, ¿qué datos se envían?",
    "options": [
      "Solo a=1",
      "a=1 y b vacío",
      "a=1 y b=2",
      "Solo b=2"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "No se envía siquiera la clave del control deshabilitado.",
      "Estar presente en el DOM no basta para que se envíe el control deshabilitado.",
      "El estado disabled excluye precisamente al segundo control."
    ],
    "explanation": "Los controles deshabilitados se omiten al construir las entradas del envío normal.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, infraestructura de formularios, construcción de la lista de entradas",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q36",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Una caja CSS tiene width de 200 px, box-sizing de border-box, 12 px de relleno y 2 px de borde en cada lado. Sin otras restricciones, ¿qué ancho queda para el contenido?",
    "options": [
      "176 px",
      "200 px",
      "186 px",
      "172 px"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Solo resta los rellenos y deja sin descontar los bordes.",
      "Ese resultado se obtendría con el modelo content-box para el ancho declarado.",
      "Descuenta el relleno y el borde de un solo lateral.",
      ""
    ],
    "explanation": "Al ancho declarado se restan dos bordes de 2 px y dos rellenos de 12 px.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, CSS Sizing Level 3, apartado de box-sizing",
    "sourceUrl": "https://www.w3.org/TR/css-sizing-3/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q37",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En JavaScript se declara «const datos = [2, 4]; const dobles = datos.map(x => x * 2);». ¿Qué contiene datos tras ejecutar ambas líneas?",
    "options": [
      "[2, 8]",
      "[2, 4]",
      "[4, 8]",
      "[2, 4, 4, 8]"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La función no reasigna el segundo elemento de la fuente.",
      "",
      "Es el contenido del nuevo array dobles.",
      "No hay una operación de adición al final del array original."
    ],
    "explanation": "map genera otro array y esta función no modifica los elementos de la fuente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "ECMA-262, ECMAScript 2025, apartado 23.1.3, Array.prototype.map",
    "sourceUrl": "https://262.ecma-international.org/16.0/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q38",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "¿Qué selector CSS elige elementos li que son hijos directos de un elemento ul?",
    "options": [
      "li:first-child",
      "ol + li",
      "ul > li",
      "li > ul"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Solo coincide con el primer hijo si es li, sea cual sea el tipo de su padre.",
      "Ese combinador relaciona hermanos adyacentes y además parte de una lista ordenada.",
      "",
      "Este selector selecciona ul dentro de li e invierte el objetivo."
    ],
    "explanation": "El combinador de hijo exige una única relación directa padre-hijo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, Selectors Level 4, combinadores de hijos",
    "sourceUrl": "https://www.w3.org/TR/selectors-4/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q39",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En XML se define un espacio de nombres predeterminado en el elemento raíz. ¿Qué ocurre con un atributo ordinario sin prefijo declarado en un elemento contenido?",
    "options": [
      "Carece de espacio de nombres",
      "Pertenece al espacio reservado xmlns",
      "Pertenece al espacio reservado xml",
      "Hereda el espacio predeterminado del elemento"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Ese espacio se utiliza para las declaraciones de espacios de nombres.",
      "Ese espacio se asocia a los atributos que utilizan el prefijo xml.",
      "La regla de herencia del espacio predeterminado afecta al nombre del elemento."
    ],
    "explanation": "El espacio por defecto se aplica a nombres de elementos sin prefijo, no a atributos ordinarios sin prefijo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, Namespaces in XML 1.0, apartado 6.2",
    "sourceUrl": "https://www.w3.org/TR/xml-names/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q40",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "¿Qué especificidad tiene el selector CSS «:where(#menu) a.activo» en la notación de identificadores, clases y tipos?",
    "options": [
      "0, 1, 1",
      "1, 0, 1",
      "1, 1, 1",
      "0, 2, 1"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se ha sumado el identificador interno y omitido la clase externa.",
      "Contar el identificador de :where sería adecuado para :is en este ejemplo.",
      "Se estaría contando la propia pseudoclase :where como una clase adicional."
    ],
    "explanation": "La pseudoclase :where y sus argumentos aportan cero. Solo cuentan la clase activo y el tipo a.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, Selectors Level 4, apartados 4.4 y 17",
    "sourceUrl": "https://www.w3.org/TR/selectors-4/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q41",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En JavaScript se ejecuta «const recibido = 0; const limite = recibido ?? 25;». ¿Qué valor tiene limite?",
    "options": [
      "null",
      "0",
      "25",
      "false"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El operando recibido es un número definido y no representa ausencia de valor.",
      "",
      "Sería la alternativa con un operador que descartara los valores falsos como cero.",
      "El operador devuelve un operando y no convierte el resultado a booleano."
    ],
    "explanation": "La coalescencia nula solo evalúa la alternativa para null o undefined. Cero se conserva.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "ECMA-262, ECMAScript 2025, apartados de CoalesceExpression",
    "sourceUrl": "https://262.ecma-international.org/16.0/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T07-Q42",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Un documento tiene dos párrafos. Se guarda «const lista = document.querySelectorAll(\"p\");» y luego se añade otro párrafo. ¿Cuánto vale lista.length sin repetir la consulta?",
    "options": [
      "3",
      "0",
      "2",
      "1"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Sería el resultado de repetir la consulta después de la inserción.",
      "La modificación del árbol no vacía la colección estática anterior.",
      "",
      "La incorporación de un nodo no elimina uno de los valores guardados."
    ],
    "explanation": "querySelectorAll devuelve una lista estática que conserva las coincidencias iniciales.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, DOM Standard, colecciones estáticas y método querySelectorAll",
    "sourceUrl": "https://dom.spec.whatwg.org/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q31",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Los campos obligatorios de un formulario solo se distinguen por el color rojo. ¿Qué mejora aborda directamente el uso del color como única señal?",
    "options": [
      "Elevar la saturación del borde rojo",
      "Cambiar el rojo por un azul más oscuro",
      "Añadir la palabra «obligatorio» a cada etiqueta afectada",
      "Colocar una leyenda que diga «rojo significa obligatorio»"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El cambio de saturación sigue usando una única señal cromática.",
      "La información continuaría dependiendo del color.",
      "",
      "Para identificar los campos concretos aún sería necesario distinguir el rojo."
    ],
    "explanation": "Una indicación textual permite reconocer la obligación aunque no se distinga el rojo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.4.1 Uso del color",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q32",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "En un documento HTML cuyo contenido principal está en español, ¿cómo se indica programáticamente el idioma predeterminado?",
    "options": [
      "Con charset=\"UTF-8\" en un elemento meta",
      "Con lang=\"es\" en el elemento html",
      "Con title=\"Español\" en el elemento body",
      "Con hreflang=\"es\" en un enlace"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La codificación determina cómo interpretar bytes y no qué idioma se habla.",
      "",
      "Un título de ayuda no establece el idioma de procesamiento.",
      "Informa del idioma del destino de ese enlace, no del documento actual."
    ],
    "explanation": "El atributo de idioma en la raíz permite a las ayudas técnicas seleccionar la pronunciación predeterminada.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.1.1 Idioma de la página",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q33",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un botón despliega una sección que en este momento está visible. ¿Qué estado ARIA comunica que el contenido controlado está expandido?",
    "options": [
      "aria-selected=\"true\"",
      "aria-busy=\"true\"",
      "aria-expanded=\"true\"",
      "aria-pressed=\"true\""
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Indica selección en un conjunto de opciones o pestañas.",
      "Señala que el contenido se está actualizando.",
      "",
      "Representa el estado pulsado de un botón de alternancia."
    ],
    "explanation": "Expresa el estado expandido y debe actualizarse al contraer la sección.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WAI-ARIA 1.2, estado aria-expanded",
    "sourceUrl": "https://www.w3.org/TR/wai-aria-1.2/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q34",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un tablero exige arrastrar cada tarea entre columnas. El arrastre no es esencial. ¿Qué alternativa atiende el criterio 2.5.7 de WCAG 2.2 para usuarios de puntero?",
    "options": [
      "Iniciar el arrastre después de una pulsación larga",
      "Ampliar la distancia que se puede arrastrar",
      "Ofrecer un atajo de teclado como única alternativa",
      "Seleccionar la tarea y pulsar un botón de destino"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Retrasar el gesto no elimina la necesidad de arrastre.",
      "La operación seguiría exigiendo arrastrar la tarea.",
      "El atajo puede ser útil, pero no ofrece la alternativa exigida con puntero.",
      ""
    ],
    "explanation": "La acción se completa con un puntero sin mantener un movimiento de arrastre.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.5.7 Movimientos de arrastre",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q35",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "En un trámite de varios pasos se vuelve a pedir una dirección ya introducida y vigente, sin razón de seguridad ni necesidad esencial. ¿Qué solución propone WCAG 2.2?",
    "options": [
      "Rellenarla automáticamente o permitir seleccionarla",
      "Pedir que se escriba de nuevo en dos campos",
      "Repetir el campo con un ejemplo de otra dirección",
      "Mostrar la dirección únicamente al terminar"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Duplicar la entrada aumenta la carga de transcripción.",
      "Un ejemplo no recupera la información ya aportada por la persona.",
      "El dato debe poder reutilizarse cuando vuelve a solicitarse."
    ],
    "explanation": "El criterio evita repetir información disponible dentro del mismo proceso salvo excepciones justificadas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.3.7 Entrada redundante",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q36",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una barra fija creada por el sitio tapa por completo cada control al recibir foco con teclado. ¿Qué mínimo exige el criterio 2.4.11 de nivel AA?",
    "options": [
      "Que el componente enfocado quede al menos parcialmente visible",
      "Que el control reciba foco aunque permanezca oculto",
      "Que el componente quede íntegramente visible en cada caso",
      "Que la barra muestre un enlace general de ayuda"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Recibir el foco no resuelve la ocultación total por la barra.",
      "La exigencia de visibilidad completa corresponde al criterio mejorado de nivel AAA.",
      "Un acceso a la ayuda no hace visible el componente enfocado."
    ],
    "explanation": "El criterio mínimo evita que el contenido del autor oculte el componente por completo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.4.11 Foco no oculto, mínimo",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q37",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un sitio repite el enlace de contacto en varias páginas de un mismo conjunto. El usuario no ha personalizado el orden. ¿Qué exige WCAG 2.2 sobre su ubicación?",
    "options": [
      "Situarlo al principio de cada párrafo de texto",
      "Mantener idénticas coordenadas absolutas en píxeles",
      "Sustituirlo por un asistente conversacional",
      "Mantener el orden relativo respecto del resto del contenido"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se pide consistencia entre páginas, no repetir la ayuda dentro de cada párrafo.",
      "El criterio permite diseños adaptables que cambien las posiciones físicas.",
      "La norma admite diferentes mecanismos y no obliga a cambiar de canal.",
      ""
    ],
    "explanation": "La consistencia permite volver a encontrar los mecanismos de ayuda repetidos en el mismo orden relativo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.2.6 Ayuda consistente",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q38",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "El borde diseñado por el autor es la única pista visual para localizar un campo activo. ¿Qué relación mínima de contraste necesita frente al color adyacente en WCAG 2.2 AA?",
    "options": [
      "7 a 1",
      "2 a 1",
      "4,5 a 1",
      "3 a 1"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Este umbral corresponde al contraste mejorado del texto de tamaño normal.",
      "Dos a uno queda por debajo del umbral aplicable al componente.",
      "Es la referencia habitual para texto normal en nivel AA, no el mínimo para este borde.",
      ""
    ],
    "explanation": "La información visual necesaria para identificar un control activo requiere al menos ese contraste no textual.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.4.11 Contraste no textual",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q39",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una búsqueda actualiza el texto «12 resultados» sin cambiar de contexto. ¿Qué solución permite que un lector de pantalla lo anuncie sin mover el foco?",
    "options": [
      "Asignar aria-hidden al recuento de resultados",
      "Cambiar el foco al primer elemento de la lista",
      "Publicar el recuento en una región con role=\"status\"",
      "Resaltar la cifra mediante una animación visual"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Excluiría la información del árbol de accesibilidad.",
      "Movería el foco y no implementa el anuncio del recuento solicitado.",
      "",
      "La animación no identifica el mensaje programáticamente."
    ],
    "explanation": "La región informa de un cambio de estado a las ayudas técnicas manteniendo el foco donde trabajaba la persona.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 4.1.3 Mensajes de estado",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q40",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "En WCAG 2.2 AA, si no se aplica ninguna excepción de tamaño o espaciado, ¿qué dimensiones mínimas tiene el objetivo de un control de puntero?",
    "options": [
      "16 × 16 píxeles CSS",
      "24 × 24 píxeles CSS",
      "32 × 32 píxeles CSS",
      "44 × 44 píxeles CSS"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Dieciséis píxeles por lado quedan por debajo de ambos límites.",
      "",
      "Este tamaño puede cumplir, pero es superior al mínimo indicado.",
      "Corresponde al criterio de tamaño mejorado de nivel AAA."
    ],
    "explanation": "El criterio 2.5.8 establece ese mínimo para cada objetivo sujeto a la regla general.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.5.8 Tamaño del objetivo, mínimo",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q41",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Para contenido de desplazamiento vertical que no requiere una disposición bidimensional, ¿a qué ancho equivalente debe evitarse el desplazamiento en dos dimensiones según WCAG 2.2 AA?",
    "options": [
      "640 píxeles CSS",
      "320 píxeles CSS",
      "256 píxeles CSS",
      "400 píxeles CSS"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Probar solo ese ancho deja sin comprobar vistas más estrechas exigidas por el criterio.",
      "",
      "Es la altura de referencia en el caso de desplazamiento horizontal.",
      "El porcentaje de ampliación usado en algunas pruebas no es la anchura de referencia."
    ],
    "explanation": "El ancho de referencia para reajustar contenido que se desplaza verticalmente es de 320 píxeles CSS.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.4.10 Reajuste del texto y el contenido",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T08-Q42",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un acceso obliga a recordar una contraseña. No hay alternativa ni otra excepción aplicable. ¿Qué mecanismo ayuda a satisfacer el criterio 3.3.8 de WCAG 2.2?",
    "options": [
      "Permitir el autocompletado con un gestor de contraseñas",
      "Exigir caracteres de posiciones aleatorias de memoria",
      "Bloquear la acción de pegar en el campo de acceso",
      "Acortar el plazo para escribir la contraseña"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La operación añade una tarea cognitiva de selección y recuerdo.",
      "Esa barrera dificulta el uso de mecanismos de asistencia.",
      "El nuevo límite de tiempo no ayuda a realizar la tarea de recuerdo."
    ],
    "explanation": "Un gestor que pueda completar la contraseña reduce la exigencia de recordar o transcribir el secreto.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.3.8 Autenticación accesible, mínimo",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q31",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "¿Qué comando de Git descarga objetos y referencias del remoto origin sin integrar por sí mismo los cambios en la rama de trabajo actual?",
    "options": [
      "git merge origin/main",
      "git pull origin main",
      "git push origin main",
      "git fetch origin"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Integra la referencia local indicada sin realizar por sí mismo la descarga.",
      "Tras obtener datos intenta integrar la rama solicitada en la rama actual.",
      "El flujo principal de esa operación va desde el repositorio local al remoto.",
      ""
    ],
    "explanation": "Actualiza la información local del remoto sin realizar automáticamente una fusión o reorganización sobre la rama actual.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git fetch, descripción del comando",
    "sourceUrl": "https://git-scm.com/docs/git-fetch",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q32",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "En un proyecto Java 21, ¿qué herramienta del JDK genera documentación de la API a partir del código y los comentarios de documentación?",
    "options": [
      "jlink",
      "javadoc",
      "javap",
      "javac"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Construye una imagen de ejecución modular personalizada.",
      "",
      "Inspecciona la estructura y el bytecode de las clases compiladas.",
      "Es el compilador del lenguaje Java a archivos de clase."
    ],
    "explanation": "Analiza las declaraciones y sus comentarios y genera documentación mediante un doclet.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Oracle, JDK 21, herramienta javadoc, descripción de javadoc",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javadoc.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q33",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se revisa entre compañeros una especificación de requisitos antes de escribir el programa. ¿Qué forma de prueba se está realizando?",
    "options": [
      "Prueba estática",
      "Prueba dinámica de sistema",
      "Prueba de carga",
      "Prueba de recuperación operativa"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Requeriría ejecutar el sistema para observar su comportamiento.",
      "Se evaluaría el comportamiento del sistema sometido a determinada demanda.",
      "Se comprobaría si el servicio puede recuperarse tras una interrupción."
    ],
    "explanation": "La revisión estudia un producto de trabajo sin ejecutar el software.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 3.1",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q34",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Según la Guía Scrum de 2020, ¿cuál es la duración máxima de un Sprint?",
    "options": [
      "Un mes",
      "Una semana",
      "Dos semanas",
      "Un trimestre"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Una semana es una duración válida pero inferior al máximo.",
      "Es una cadencia frecuente, aunque la guía permite una mayor.",
      "Tres meses superan el límite previsto por Scrum."
    ],
    "explanation": "Los Sprints son eventos de duración fija de un mes o menos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Guía Scrum 2020, versión española, evento Sprint",
    "sourceUrl": "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q35",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "El objetivo del Sprint ha quedado obsoleto. ¿Quién tiene autoridad para cancelar el Sprint según Scrum 2020?",
    "options": [
      "El Scrum Master",
      "El representante de los usuarios finales",
      "El equipo de desarrolladores por votación",
      "El Product Owner"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Facilita el marco de trabajo y no recibe esa potestad de cancelación.",
      "Puede aportar razones para cancelar sin disponer de la atribución formal.",
      "La autoorganización del trabajo no transfiere esa autoridad al grupo.",
      ""
    ],
    "explanation": "El responsable del producto es quien puede tomar esa decisión cuando el objetivo pierde vigencia.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Guía Scrum 2020, versión española, cancelación del Sprint",
    "sourceUrl": "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q36",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Una rama de mantenimiento necesita aplicar el cambio de un único commit de otra rama, sin integrar el resto de su historial. ¿Qué operación encaja?",
    "options": [
      "git merge",
      "git cherry-pick",
      "git fetch",
      "git tag"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Integra las líneas de desarrollo y puede incorporar otros cambios de la rama.",
      "",
      "Trae objetos y referencias, pero no aplica ese cambio al trabajo actual.",
      "Asocia un nombre a un objeto del repositorio sin reproducir sus modificaciones."
    ],
    "explanation": "Reproduce el cambio introducido por el commit seleccionado sobre la rama actual.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git cherry-pick, descripción de cherry-pick",
    "sourceUrl": "https://git-scm.com/docs/git-cherry-pick",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q37",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Un proyecto sigue un modelo en cascada clásico. ¿Qué rasgo lo diferencia de un enfoque iterativo?",
    "options": [
      "Organiza el trabajo en fases principalmente secuenciales",
      "Centra cada vuelta de una espiral en evaluar riesgos",
      "Repite el ciclo en Sprints de duración fija",
      "Reprioriza un incremento en cada iteración"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Describe el desarrollo en espiral y no el flujo clásico en cascada.",
      "Los Sprints son propios del marco Scrum.",
      "La repetición de ciclos y la entrega incremental corresponden a otro enfoque."
    ],
    "explanation": "El modelo en cascada plantea una progresión de fases como requisitos, diseño, implementación y pruebas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 2.1, modelos del ciclo de vida",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q38",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "En GitHub Actions, ¿qué clave del trabajo de publicación expresa que debe esperar a que el trabajo pruebas termine con éxito, con el comportamiento predeterminado?",
    "options": [
      "uses",
      "runs-on",
      "needs",
      "permissions"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Referencia una acción o un flujo reutilizable y no fija la dependencia indicada.",
      "Selecciona el entorno en el que se ejecutará el trabajo.",
      "",
      "Ajusta los permisos que se conceden al token del flujo."
    ],
    "explanation": "La dependencia entre trabajos se declara con needs y condiciona el trabajo posterior al éxito del anterior por defecto.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "GitHub Docs, sintaxis de flujos de trabajo de GitHub Actions, sintaxis jobs.<job_id>.needs",
    "sourceUrl": "https://docs.github.com/es/actions/reference/workflows-and-actions/workflow-syntax",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q39",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se conoce una revisión que funciona y otra posterior que falla. Suponiendo una única introducción del fallo, ¿qué comando ayuda a localizarla reduciendo a la mitad el intervalo de búsqueda?",
    "options": [
      "git reflog",
      "git describe",
      "git bisect",
      "git blame"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Recoge movimientos locales de las referencias y no prueba revisiones intermedias.",
      "Genera un nombre legible para una revisión a partir de referencias próximas.",
      "",
      "Muestra qué revisión modificó por última vez líneas concretas de un archivo."
    ],
    "explanation": "Selecciona revisiones intermedias y descarta partes de la historia al marcarlas como buenas o malas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git bisect, búsqueda binaria de una regresión",
    "sourceUrl": "https://git-scm.com/docs/git-bisect",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q40",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Un campo admite enteros de 18 a 65, ambos incluidos. Aplicando análisis de valores límite de dos valores en ambos extremos, ¿qué conjunto se prueba?",
    "options": [
      "18, 19, 64 y 65",
      "17, 19, 64 y 66",
      "17, 18, 65 y 66",
      "16, 18, 65 y 67"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El conjunto se mantiene dentro del intervalo y no cruza los límites.",
      "Se omiten los dos valores extremos que sí son válidos.",
      "",
      "Los valores exteriores no son los vecinos más próximos de los límites."
    ],
    "explanation": "Se incluye cada extremo válido y el vecino inmediato de la partición inválida contigua.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 4.2.2, análisis de valores límite",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q41",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se construye una tabla de decisión completa con tres condiciones booleanas independientes y combinaciones factibles. Antes de simplificar, ¿cuántas reglas distintas se necesitan?",
    "options": [
      "Seis",
      "Tres",
      "Nueve",
      "Ocho"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Sumar dos alternativas por cada condición ignora sus combinaciones.",
      "Se ha contado una columna por condición en vez de por combinación.",
      "Elevar tres al cuadrado invierte la base y el exponente del cálculo.",
      ""
    ],
    "explanation": "Cada condición tiene dos resultados posibles y se combinan multiplicando 2 × 2 × 2.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 4.2.3, tablas de decisión",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B3-T09-Q42",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se publicó un commit ordinario defectuoso y después hubo otros válidos. ¿Qué operación registra un nuevo commit inverso del defectuoso conservando la historia compartida?",
    "options": [
      "git restore de un fichero desde el último commit",
      "git revert aplicado al commit defectuoso",
      "git reset --hard al padre del commit",
      "git rebase interactivo para eliminar el commit"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Restaurar el estado actual de un archivo no crea la inversión del commit antiguo.",
      "",
      "Desplaza la referencia y descarta en la rama actual los cambios posteriores que se quieren conservar.",
      "Reescribiría la historia y cambiaría los identificadores de revisiones posteriores."
    ],
    "explanation": "Revert registra la inversión de los cambios seleccionados sin retirar el commit original del historial.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git revert, descripción de revert",
    "sourceUrl": "https://git-scm.com/docs/git-revert",
    "reviewedOn": "2026-12-29",
    "active": true
  }
]
