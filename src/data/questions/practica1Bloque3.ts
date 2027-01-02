import type { Question } from '../../domain/types.ts'

export const practica1Bloque3: Question[] = [
  {
    "id": "B3-T01-Q43",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En el modelo conceptual se conserva la fecha de nacimiento y se calcula la edad a la fecha de consulta. ¿Qué clase de atributo es la edad en este diseño?",
    "options": [
      "Compuesto",
      "Derivado",
      "Multivaluado",
      "Identificador"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Calcular la edad no consiste en dividir el campo en subatributos.",
      "",
      "En una fecha determinada se obtiene una edad, no una colección de edades.",
      "Distintas personas pueden tener la misma edad."
    ],
    "explanation": "Su valor se obtiene a partir de la fecha de nacimiento y la fecha de referencia.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, atributos derivados",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q44",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Una plaza de aparcamiento se identifica por el par (edificio, número). Ambos valores pueden repetirse por separado. ¿Qué tipo de clave forma el par?",
    "options": [
      "De búsqueda no única",
      "Compuesta",
      "Simple",
      "Parcial de un edificio"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El enunciado garantiza precisamente la unicidad conjunta.",
      "",
      "Una clave simple estaría formada por un único atributo.",
      "El par ya identifica completamente la plaza, no es solo un discriminante local."
    ],
    "explanation": "La identificación requiere combinar dos atributos y ninguno basta por sí mismo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, claves compuestas",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q45",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "El precio pactado depende a la vez de un proveedor, un producto y un proyecto. ¿Qué grado tiene la relación conceptual que vincula simultáneamente las tres entidades?",
    "options": [
      "Cuaternario",
      "Ternario",
      "Unario",
      "Binario"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El precio es un atributo de la relación, no una cuarta entidad participante.",
      "",
      "La autorrelación de un tipo de entidad tendría grado uno.",
      "Vincular únicamente dos participantes omitiría el contexto del tercero."
    ],
    "explanation": "El grado cuenta cuántos tipos de entidad intervienen en una misma relación.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, relaciones ternarias",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q46",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En un modelo relacional ordinario, una oficina puede gestionar varios expedientes y cada expediente corresponde obligatoriamente a una sola oficina. ¿Qué diseño refleja esa relación sin crear una tabla intermedia?",
    "options": [
      "Una clave ajena obligatoria en Expediente hacia Oficina",
      "Una referencia opcional con unicidad en Expediente",
      "Una clave ajena única en Oficina hacia Expediente",
      "Una lista de expedientes en una columna de Oficina"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La unicidad limitaría cada oficina a un expediente y la nulabilidad permitiría expedientes sin oficina.",
      "Guardar una sola referencia en Oficina impediría representar varios expedientes por oficina.",
      "La lista repetida impide tratar cada referencia como un valor atómico del diseño normalizado."
    ],
    "explanation": "Cada fila del lado muchos puede identificar a su única oficina mediante una referencia no nula.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, relaciones uno a muchos",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q47",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Una persona puede dominar varias lenguas. En el modelo conceptual se registra «lenguas» como atributo cuyos valores son códigos individuales. ¿Cómo se clasifica por el número de valores?",
    "options": [
      "Monovaluado",
      "Derivado por cálculo",
      "Identificador único",
      "Multivaluado"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Un solo valor impediría reflejar simultáneamente varias lenguas.",
      "La cantidad de valores permitidos no implica que se obtengan mediante una fórmula.",
      "Un mismo código de lengua puede aparecer en muchas personas.",
      ""
    ],
    "explanation": "Para la misma persona se admite un conjunto de códigos de lengua.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, atributos multivaluados",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q48",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Cada investigador participa en varios proyectos y cada proyecto tiene varios investigadores. Se registra una sola dedicación para cada pareja. ¿Dónde corresponde guardar las horas de dedicación?",
    "options": [
      "En la asociación investigador-proyecto",
      "En el catálogo de departamentos",
      "En la descripción general del proyecto",
      "En la ficha general del investigador"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El departamento no identifica a la pareja que determina la dedicación.",
      "Un valor del proyecto no separa las horas aportadas por cada investigador.",
      "Una cifra personal no distingue la dedicación a proyectos diferentes."
    ],
    "explanation": "Las horas dependen de la combinación, de modo que pertenecen a la fila que relaciona ambos identificadores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, relaciones muchos a muchos",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q49",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Si A determina funcionalmente al conjunto de atributos B y C, ¿qué conclusión se obtiene por descomposición?",
    "options": [
      "C → A",
      "B → A",
      "A → B",
      "B → C"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Conocer C puede ser insuficiente para deducir A.",
      "La descomposición no permite invertir una dependencia.",
      "",
      "Dos atributos con el mismo determinante no tienen por qué determinarse entre sí."
    ],
    "explanation": "Separar atributos del lado derecho conserva la dependencia con el mismo determinante.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, regla de descomposición",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q50",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Una tabla de ejemplo incluye los pares (código, zona) (1, Norte), (2, Sur), (3, Norte). ¿Qué nueva fila refuta la dependencia código → zona?",
    "options": [
      "5, Sur",
      "4, Norte",
      "6, Oeste",
      "1, Sur"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El nuevo determinante 5 no tenía una zona previa incompatible.",
      "Varios códigos pueden compartir zona sin infringir la dependencia.",
      "Una zona nueva para un código nuevo respeta la regla.",
      ""
    ],
    "explanation": "El código 1 quedaría asociado a dos zonas distintas dentro de la misma relación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, dependencia funcional",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q55",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "Con independencia del contenido de R(A,B,C), ¿cuál de estas dependencias es trivial por reflexividad?",
    "options": [
      "AB → B",
      "C → AB",
      "AB → C",
      "A → BC"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "No se deduce de la sola presencia del atributo C.",
      "C no figura en AB y requeriría una regla adicional.",
      "B y C no están incluidos en el lado izquierdo."
    ],
    "explanation": "El atributo B pertenece al conjunto de atributos del determinante AB.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, axioma de reflexividad",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q56",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En PEDIDO(id, oficina, provincia), id es la única clave candidata. Se cumplen id → oficina y oficina → provincia. ¿Qué descomposición elimina la dependencia transitiva y conserva el vínculo necesario?",
    "options": [
      "PEDIDO(id, provincia) y OFICINA(oficina, provincia)",
      "PEDIDO(id, oficina) y ZONA(id, provincia)",
      "PEDIDO(id, oficina) y OFICINA(oficina, provincia)",
      "PEDIDO(id) y OFICINA(oficina, provincia)"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Al compartir provincia no se recupera qué oficina concreta gestionó cada pedido.",
      "La provincia sigue ligada al pedido y se pierde la dependencia local oficina → provincia.",
      "",
      "Las dos tablas carecen de un atributo común que permita reconstruir cada vínculo."
    ],
    "explanation": "La provincia se conserva una vez por oficina y oficina enlaza la relación resultante con cada pedido.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 12, apartado sobre tercera forma normal",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-12-normalization/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q57",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En R(A,B,C,D,E) las dependencias básicas son A → B, B → C y CD → E. ¿Cuál es el cierre de A?",
    "options": [
      "A y B",
      "A, B, C y E",
      "A, B, C, D y E",
      "A, B y C"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Falta aplicar la dependencia B → C al atributo ya obtenido.",
      "La presencia de C por sí sola no satisface el determinante compuesto CD.",
      "Ninguna de las reglas introduce D a partir de A.",
      ""
    ],
    "explanation": "A permite obtener B y después C. Falta D para utilizar CD → E.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 11, axiomas de Armstrong",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-11-functional-dependencies/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T01-Q58",
    "topicId": "B3-T01",
    "blockId": "III",
    "statement": "En una relación, A y B son claves candidatas individuales. C no es clave. ¿Cómo se clasifica el conjunto de atributos {A, C} respecto a la identificación de filas?",
    "options": [
      "Clave ajena obligatoria",
      "Clave candidata compuesta",
      "Superclave no mínima",
      "Conjunto incapaz de identificar filas"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "No se ha especificado una referencia a otra relación que obligue a tratarlo como clave ajena.",
      "Una clave candidata no admite retirar un componente conservando la unicidad.",
      "",
      "Incluir la clave A garantiza que el par distingue cualquier fila."
    ],
    "explanation": "A ya identifica una fila por sí sola. Añadir C conserva la unicidad, pero elimina la minimalidad.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "BCcampus, Database Design, capítulo 8, clave candidata, unicidad y minimalidad",
    "sourceUrl": "https://opentextbc.ca/dbdesign01/chapter/chapter-8-entity-relationship-model/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q43",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int a = 7, b = 2; double r = a / b;». ¿Qué valor queda en r?",
    "options": [
      "3.5",
      "4.0",
      "3.0",
      "1.0"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se obtendría convirtiendo un operando a double antes de dividir.",
      "La división entera descarta la fracción en lugar de redondear hacia arriba.",
      "",
      "El uno es el resto de dividir siete entre dos."
    ],
    "explanation": "La división de dos int produce 3 y después se convierte ese resultado a double.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.17.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q44",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "Se declara en Java 21 «int[] v = new int[6];». ¿Cuál es el mayor índice que permite leer un elemento de v sin provocar una excepción?",
    "options": [
      "4",
      "6",
      "7",
      "5"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Tras el índice cuatro queda todavía un elemento accesible.",
      "La longitud del array no es un índice válido.",
      "El índice siete queda dos posiciones por encima del último índice válido.",
      ""
    ],
    "explanation": "Los componentes se numeran desde 0 hasta la longitud del array menos uno.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 10.4",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q45",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int n = 8; do { n++; } while (n < 5);». ¿Con qué valor termina n?",
    "options": [
      "8",
      "10",
      "5",
      "9"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Ese valor quedaría intacto con un while que comprobara primero la condición.",
      "Haría falta una segunda iteración, pero nueve ya incumple la condición.",
      "El bucle no asigna a n el valor límite de la comparación.",
      ""
    ],
    "explanation": "El cuerpo de do se ejecuta antes de la primera comprobación de la condición.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 14.13",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q46",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se declara «int x = 0; boolean r = x != 0 && 12 / x > 2;». ¿Qué ocurre al evaluar r?",
    "options": [
      "Se asigna false a r",
      "Se produce un error de compilación",
      "Se asigna true a r",
      "Se lanza ArithmeticException"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Ambos operandos de la conjunción son booleanos y la expresión es válida.",
      "Una conjunción con su primer término falso no produce verdadero.",
      "La división por cero sería problemática si se llegara a ejecutar."
    ],
    "explanation": "La primera condición es falsa y el operador de cortocircuito omite la división.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.23",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q47",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int s = 0; for (int i = 1; i < 6; i++) { if (i * i > 8) break; s += i; }». ¿Qué valor termina almacenado en s?",
    "options": [
      "15",
      "1",
      "6",
      "3"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es la suma del recorrido completo si se ignorase la salida anticipada.",
      "El cuadrado de dos sigue siendo inferior a ocho, por lo que también se suma dos.",
      "Se ha contado también la iteración en la que se ejecuta break.",
      ""
    ],
    "explanation": "Se suman 1 y 2. Cuando i vale 3 su cuadrado supera ocho y se abandona el bucle antes de sumar.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 14.15",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q48",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int a = 4, b = 9; int r = a > b ? a++ : --b;». ¿Cuál es la terna final (a, b, r)?",
    "options": [
      "4, 8, 8",
      "4, 8, 9",
      "5, 8, 8",
      "5, 9, 4"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El resultado nueve exigiría un postdecremento en la rama elegida.",
      "La operación a++ pertenece a la rama que no se evalúa.",
      "Es el efecto que tendría ejecutar la rama verdadera de la expresión."
    ],
    "explanation": "Se evalúa la rama falsa. El predecremento reduce b antes de proporcionar el valor 8.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.25",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q49",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int[] a = {2, 4}; int[] b = a; b[1] = 9;». ¿Cuánto vale a[1] al final?",
    "options": [
      "4",
      "9",
      "0",
      "2"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El valor se mantendría al modificar una copia independiente creada con clone().",
      "",
      "No se ha creado un segundo array inicializado por defecto.",
      "El índice cero mantiene el dos, pero la pregunta se refiere al índice uno."
    ],
    "explanation": "La asignación copia una referencia. Ambas variables permiten acceder al mismo segundo elemento.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 10.2 y 10.4",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-10.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q50",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se evalúa «int n = -17, d = 5; int r = n % d;». ¿Qué valor toma r?",
    "options": [
      "−1",
      "−2",
      "0",
      "3"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El valor menos uno dejaría una diferencia de −16, que no es múltiplo de cinco.",
      "",
      "El dividendo no es múltiplo del divisor, por lo que queda resto.",
      "Es el residuo positivo de otra convención de división, no el resultado de % en Java."
    ],
    "explanation": "El cociente entero es −3. El resto satisface −17 = (−3 × 5) + (−2).",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.17.3",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q55",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int[] a = {1, 2, 3}; for (int x : a) { x *= 2; }». ¿Qué contenido queda en a?",
    "options": [
      "2, 2, 3",
      "1, 2, 6",
      "1, 2, 3",
      "2, 4, 6"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La primera asignación modifica x igual que las demás, no el primer elemento.",
      "La última iteración tampoco escribe en la posición original.",
      "",
      "Los valores se duplicarían si se asignaran mediante los índices del array."
    ],
    "explanation": "Cada x recibe una copia del valor primitivo. La asignación modifica esa variable local.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 14.14.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q56",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "En Java 21 se ejecuta «int n = 3; int r = n + (n = 5) * 2;». ¿Qué par queda en (n, r)?",
    "options": [
      "5, 13",
      "5, 15",
      "3, 13",
      "5, 16"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Releer el primer operando después de asignar 5 incumple el orden de evaluación.",
      "La asignación dentro de los paréntesis sí modifica la variable n.",
      "El producto afecta al segundo término, no a la suma de ambos."
    ],
    "explanation": "Se conserva el 3 del primer operando antes de evaluar la asignación. Después se suma 5 × 2.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartados 15.7.1 y 15.26",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q57",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "Una clase Java 21 contiene «static int f() { int x = 2; try { return x; } finally { x = 8; } }». ¿Qué devuelve f()?",
    "options": [
      "8",
      "El método no compila",
      "2",
      "0"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Cambiar la variable local en finally no vuelve a evaluar el retorno pendiente.",
      "Un bloque finally que termina normalmente es compatible con el retorno de try.",
      "",
      "La variable x ha sido inicializada y nunca se le asigna cero."
    ],
    "explanation": "La expresión del retorno se evalúa antes del finally y su valor primitivo ya queda determinado.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 14.20.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T02-Q58",
    "topicId": "B3-T02",
    "blockId": "III",
    "statement": "Una clase Java 21 declara «static int g(int n) { return n < 2 ? 1 : g(n - 1) + 2 * g(n - 2); }». ¿Cuánto devuelve g(5)?",
    "options": [
      "8",
      "21",
      "32",
      "11"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Es la sucesión que resultaría al quitar el factor dos de la segunda llamada.",
      "",
      "Duplicar en cada paso no respeta la combinación de las dos llamadas previas.",
      "Corresponde a g(4), justo antes del último nivel de cálculo."
    ],
    "explanation": "Desde g(0) = g(1) = 1 se obtienen sucesivamente 3, 5, 11 y 21.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 15.12.4, invocación recursiva",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-15.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q43",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL 18, ¿qué devuelve la expresión SELECT NULLIF(7, 7)?",
    "options": [
      "NULL",
      "TRUE",
      "0",
      "7"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La igualdad es la prueba interna, no el resultado de la función.",
      "La función no calcula la diferencia de los argumentos.",
      "El primer argumento se conservaría si los valores fueran distintos."
    ],
    "explanation": "NULLIF devuelve un valor nulo cuando ambos argumentos son iguales.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, expresiones condicionales, apartado 9.18.3",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-conditional.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q44",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La tabla municipios contiene la columna texto provincia con los valores «Lugo», «Lugo» y «León». ¿Qué palabra se intercala entre SELECT y provincia para obtener una sola fila por valor?",
    "options": [
      "ALL",
      "HAVING",
      "UNION",
      "DISTINCT"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "ALL conserva la multiplicidad original de las filas.",
      "La cláusula HAVING aplica una condición a grupos y no se escribe tras SELECT.",
      "Esta operación combina dos resultados compatibles, no modifica una proyección en ese lugar.",
      ""
    ],
    "explanation": "DISTINCT elimina del resultado las filas duplicadas después de la proyección.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, SELECT, cláusula SELECT DISTINCT",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-select.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q45",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL 18, la tabla recibos(id) contiene los enteros del 1 al 9 sin repeticiones. ¿Cuántas filas devuelve SELECT id FROM recibos ORDER BY id LIMIT 3?",
    "options": [
      "1",
      "6",
      "9",
      "3"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Ordenar por una clave no selecciona por sí solo un único recibo.",
      "Es la cantidad de filas que quedarían después de omitir las tres primeras mediante OFFSET.",
      "El ordenamiento conserva nueve filas antes de aplicar el límite.",
      ""
    ],
    "explanation": "LIMIT 3 devuelve como máximo tres filas y aquí hay suficientes para completar el límite.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, SELECT, cláusula LIMIT",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-select.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q46",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En SQL se evalúa SELECT CASE WHEN 7 > 5 THEN 'A' WHEN 7 > 2 THEN 'B' ELSE 'C' END. ¿Qué valor devuelve?",
    "options": [
      "NULL",
      "C",
      "A",
      "B"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Hay una rama verdadera que devuelve texto explícito.",
      "La rama ELSE se usa si ninguna condición de WHEN es verdadera.",
      "",
      "La segunda condición también es cierta, pero aparece después de una satisfecha."
    ],
    "explanation": "CASE devuelve el resultado de la primera condición verdadera. No sigue buscando otra rama.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, expresiones condicionales, apartado 9.18.1",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-conditional.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q47",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL las consultas A y B producen respectivamente los enteros [1, 1, 2, 3] y [1, 4]. ¿Qué valores devuelve A EXCEPT B, sin considerar el orden?",
    "options": [
      "1 y 4",
      "1, 2 y 3",
      "2 y 3",
      "1, 2, 3 y 4"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Son los datos de B, no la diferencia a favor de A.",
      "Mantener una aparición del uno correspondería a EXCEPT ALL.",
      "",
      "Es el conjunto que aportaría UNION al reunir ambos resultados."
    ],
    "explanation": "EXCEPT quita los valores de la segunda consulta y elimina duplicados del resultado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, combinación de consultas, apartado 7.4",
    "sourceUrl": "https://www.postgresql.org/docs/18/queries-union.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q48",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La tabla lotes(cantidad) de PostgreSQL, con cantidad entera, está vacía. ¿Qué valor produce la única fila de SELECT SUM(cantidad) FROM lotes?",
    "options": [
      "No devuelve filas",
      "NULL",
      "0",
      "1"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Una agregación sin GROUP BY forma un único grupo incluso con entrada vacía.",
      "",
      "Para obtener cero explícitamente puede aplicarse COALESCE al resultado de SUM.",
      "Una fila de salida no significa que la suma de sus entradas sea uno."
    ],
    "explanation": "SUM no dispone de valores que agregar y devuelve nulo cuando el grupo carece de entradas.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, funciones de agregación, apartado 9.21",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-aggregate.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q49",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "La tabla pagos(codigo, euros) tiene (A, 10), (A, 12) y (B, 8). ¿Qué devuelve SELECT codigo, SUM(euros) FROM pagos GROUP BY codigo HAVING SUM(euros) > 15?",
    "options": [
      "Una fila con A y 12",
      "Una fila con B y 8",
      "Una fila con A y 22",
      "Dos filas con A y 22, B y 8"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese importe es el máximo de A y no su suma.",
      "Conservar B invertiría la comparación de HAVING.",
      "",
      "Se han calculado las sumas pero se ha omitido el filtro de grupos."
    ],
    "explanation": "El grupo A suma 22 y supera el umbral. El grupo B queda fuera con ocho euros.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, SELECT, cláusula GROUP BY",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-select.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q50",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL, la tabla partes(id, n) contiene (1, 4), (2, 9) y (3, 5). ¿Qué valor corresponde al id 3 al calcular LAG(n, 1, 0) OVER (ORDER BY id) sobre las tres filas?",
    "options": [
      "4",
      "5",
      "0",
      "9"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El cuatro queda dos posiciones por detrás de la fila consultada.",
      "Cinco es el valor actual, no el de la precedencia indicada.",
      "El valor por defecto se aplica cuando falta la fila anterior.",
      ""
    ],
    "explanation": "LAG toma el valor de n de la fila anterior en el orden de id, es decir, la de id 2.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, funciones de ventana, apartado 9.22, lag",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-window.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q55",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL 18 un disparador AFTER DELETE FOR EACH ROW está activo y no tiene condición adicional. Una orden DELETE borra 12 filas. ¿Cuántas veces se invoca su función?",
    "options": [
      "12",
      "1",
      "24",
      "0"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Una ejecución por orden corresponde a FOR EACH STATEMENT.",
      "El disparador está definido después del cambio, no en dos momentos distintos.",
      "La eliminación efectiva de filas sí activa el disparador AFTER DELETE."
    ],
    "explanation": "Un disparador de fila se ejecuta una vez por cada fila eliminada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, CREATE TRIGGER, parámetro FOR EACH ROW",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-createtrigger.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q56",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL, vacia(n) es una tabla sin filas con n entera. ¿Qué valor produce SELECT 4 > ALL (SELECT n FROM vacia)?",
    "options": [
      "FALSE",
      "TRUE",
      "Error de cardinalidad",
      "NULL"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La comparación existencial con ANY devolvería falso sobre ese conjunto vacío.",
      "",
      "ALL admite una subconsulta de una columna con cero o más filas.",
      "La ausencia de filas no equivale a recibir una fila que contenga un nulo."
    ],
    "explanation": "La condición universal sobre un conjunto vacío se cumple al no existir ningún contraejemplo.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, expresiones de subconsulta, apartado 9.24.5",
    "sourceUrl": "https://www.postgresql.org/docs/18/functions-subquery.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q57",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL 18, importes(id, euros) contiene (1, 10), (2, 10), (3, 30). Se evalúa SUM(euros) OVER (ORDER BY euros). ¿Qué suma aparece para cada una de las dos filas con importe 10?",
    "options": [
      "50 en ambas",
      "20 en ambas",
      "10 en ambas",
      "10 en una y 20 en otra"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El valor treinta viene después del grupo de pares y queda fuera de su marco.",
      "",
      "Cada fila tendría que quedar aislada de su par para obtener diez en las dos.",
      "Esa progresión corresponde a un marco ROWS acumulado fila a fila."
    ],
    "explanation": "El marco predeterminado llega hasta el último par con igual clave de ordenación e incluye los dos dieces.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, SELECT, cláusula de ventana, marco predeterminado",
    "sourceUrl": "https://www.postgresql.org/docs/18/sql-select.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T03-Q58",
    "topicId": "B3-T03",
    "blockId": "III",
    "statement": "En PostgreSQL 18, A devuelve 1 y 2, B devuelve 2 y 3 y C devuelve 3. Con una columna entera en cada consulta, ¿qué conjunto produce A UNION B INTERSECT C sin paréntesis?",
    "options": [
      "1, 2 y 3",
      "Solo 3",
      "1 y 2",
      "Solo 2"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Sería el resultado de realizar la unión de A y B antes de la intersección con C.",
      "La intersección de B con C aporta un valor adicional ausente de A.",
      "Es el elemento compartido entre A y B, no la operación indicada."
    ],
    "explanation": "INTERSECT se agrupa antes que UNION. Primero queda 3 de la intersección y se une con 1 y 2.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, combinación de consultas, apartado 7.4, precedencia",
    "sourceUrl": "https://www.postgresql.org/docs/18/queries-union.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q43",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En Java 21, ¿con qué modificador se declara una clase ordinaria para impedir que tenga subclases?",
    "options": [
      "protected",
      "abstract",
      "sealed",
      "final"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es un modificador de acceso aplicable, entre otros elementos, a clases miembro.",
      "Una clase abstracta está pensada para completarse mediante subclases.",
      "Una clase sellada restringe cuáles pueden ser sus subclases directas, pero admite herencia.",
      ""
    ],
    "explanation": "Una clase final no admite que otra clase la extienda.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.1.1.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q44",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En un modelo UML, una operación solo debe ser visible dentro del elemento que la contiene. ¿Qué visibilidad corresponde?",
    "options": [
      "Protegida",
      "Pública",
      "Privada",
      "De paquete"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Los elementos que especializan al propietario también pueden ver un miembro protegido.",
      "La visibilidad pública permite el acceso desde los elementos que ven al propietario.",
      "",
      "Amplía el ámbito a los miembros del paquete que contiene el elemento."
    ],
    "explanation": "La visibilidad privada restringe el acceso al espacio de nombres propietario.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 7.8.24, VisibilityKind",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q45",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una clase pública ordinaria de Java 21 no declara constructores y su superclase es Object. ¿Qué constructor se declara implícitamente?",
    "options": [
      "Uno con un parámetro por campo",
      "Uno con un parámetro de tipo Object",
      "Uno privado sin parámetros",
      "Uno público sin parámetros"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Esa regla recuerda al constructor canónico de un registro, no al de una clase ordinaria.",
      "El constructor implícito no recibe una referencia al objeto que se crea.",
      "La clase es pública y por tanto no se infiere un constructor privado.",
      ""
    ],
    "explanation": "El constructor predeterminado tiene el acceso de la clase y llama al constructor sin argumentos de Object.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.8.9",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q46",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "El caso de uso «Validar solicitud» es completo por sí mismo. Cuando se detecta una incidencia, «Solicitar aclaración» añade comportamiento en un punto de extensión. ¿Qué relación parte del caso adicional hacia el caso base?",
    "options": [
      "«include»",
      "«extend»",
      "Generalización",
      "Realización"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La inclusión integra el comportamiento del caso incluido en el del caso que lo invoca.",
      "",
      "La relación de especialización no describe la inserción en un punto de extensión.",
      "Una realización vincula una especificación con el elemento que la implementa."
    ],
    "explanation": "La extensión incorpora comportamiento en puntos previstos del caso base cuando se dan las condiciones.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 18.2.2, Extend",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q47",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En una actividad UML se lanzan en paralelo dos comprobaciones. El trámite debe continuar al completarse ambas. ¿Qué nodo permite esa sincronización con su condición predeterminada?",
    "options": [
      "MergeNode",
      "DecisionNode",
      "ForkNode",
      "JoinNode"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La mezcla reúne recorridos alternativos sin esperar a todas las ramas.",
      "Una decisión selecciona una salida en función de condiciones.",
      "La bifurcación distribuye un flujo hacia varias ramas concurrentes.",
      ""
    ],
    "explanation": "La unión espera las entradas de ambos flujos de control antes de permitir la continuación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 15.7.20, JoinNode",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q48",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En Java 21 se declara «interface Limites { int MAX = 20; }». ¿Qué modificadores tiene MAX de forma implícita?",
    "options": [
      "public static final",
      "protected static mutable",
      "public final de instancia",
      "private static final"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Ni el acceso protegido ni la posibilidad de reasignación corresponden a este campo.",
      "El valor no necesita una instancia que lo contenga.",
      "Los campos de interfaz no tienen acceso privado."
    ],
    "explanation": "Los campos de interfaz son públicos, pertenecen al tipo y se declaran finales aunque se omitan los modificadores.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 9.3",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-9.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q49",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una clase Java 21 no final debe permitir la herencia, pero se quiere impedir que se sobrescriba su método de instancia público calcular(). ¿Qué modificador se añade al método?",
    "options": [
      "abstract",
      "native",
      "final",
      "synchronized"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El modificador abstract exige que una subclase concreta aporte una implementación.",
      "Un método nativo utiliza código externo y no queda protegido contra la sobrescritura por ese motivo.",
      "",
      "La sincronización regula el acceso concurrente y no prohíbe la sobrescritura."
    ],
    "explanation": "Un método final conserva su implementación cuando se hereda.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.4.3.3",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q50",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una clase AlmacenFicheros cumple el contrato de la interfaz Almacen. ¿Qué relación UML expresa explícitamente ese compromiso de implementación?",
    "options": [
      "Dependencia de uso",
      "Realización de interfaz",
      "Composición",
      "Asociación reflexiva"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Usar una interfaz como cliente no implica proporcionar su implementación.",
      "",
      "La composición expresa propiedad fuerte de una parte por un todo.",
      "Conectaría instancias de un mismo clasificador, no una clase con el contrato que implementa."
    ],
    "explanation": "La clase realizadora se compromete a ofrecer las operaciones establecidas por la interfaz.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 10.5.6, InterfaceRealization",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q55",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En Java 21 se declara «final int[] datos = {3, 5};». ¿Qué instrucción compila a continuación en el mismo bloque?",
    "options": [
      "datos = datos.clone();",
      "datos[0] = 8;",
      "datos = new int[2];",
      "datos = null;"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La copia es otro array y reasignarla a la variable está prohibido.",
      "",
      "Crear otro array y asignarlo cambia la referencia protegida.",
      "Asignar null también supone una segunda asignación a la variable final."
    ],
    "explanation": "La referencia es final, pero se pueden modificar los componentes del array referenciado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.3.1.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q56",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una clase Java 21 Base declara «static int codigo() { return 1; }» y su subclase Hija declara «static int codigo() { return 2; }». En el mismo paquete se usa «Base b = new Hija();». ¿Cuánto devuelve b.codigo()?",
    "options": [
      "2",
      "0",
      "1",
      "Error de compilación"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La selección por el tipo real de la instancia se daría con una sobrescritura de método de instancia.",
      "Ningún cuerpo devuelve el valor por defecto de un entero.",
      "",
      "Java permite invocar el método estático mediante una referencia, aunque sea preferible usar el nombre de la clase."
    ],
    "explanation": "Los métodos estáticos se ocultan. La selección usa el tipo declarado Base de la referencia.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 8.4.8.2",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-8.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q57",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "Una actividad UML tiene dos flujos concurrentes. Un flujo alcanza un nodo final de actividad mientras el otro sigue ejecutándose. ¿Qué alcance tiene la finalización?",
    "options": [
      "Termina la ejecución de la actividad completa",
      "Se reinicia la actividad desde el nodo inicial",
      "Termina la rama que alcanza el nodo y sigue la otra",
      "Se espera al otro flujo como en una unión"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Terminar una actividad no invoca otra ejecución de forma automática.",
      "Eso corresponde a un final de flujo, no a un final de actividad.",
      "El nodo final no sincroniza las ramas para continuar después."
    ],
    "explanation": "El final de actividad provoca la terminación de los demás flujos de esa ejecución.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 15.7.3, ActivityFinalNode",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T04-Q58",
    "topicId": "B3-T04",
    "blockId": "III",
    "statement": "En un diagrama de secuencia se quiere expresar que, si se ejecuta un fragmento, se omite el resto del fragmento envolvente. ¿Qué operador de interacción se usa?",
    "options": [
      "break",
      "opt",
      "loop",
      "critical"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El fragmento opcional puede ejecutarse y después continuar la secuencia restante.",
      "Un bucle controla la repetición del operando.",
      "Una región crítica impide determinadas intercalaciones, pero no descarta el resto de la interacción."
    ],
    "explanation": "El operando de break sustituye el resto de la interacción envolvente en el caso en que se ejecuta.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "OMG, UML 2.5.1, apartado 17.12.15, InteractionOperatorKind",
    "sourceUrl": "https://www.omg.org/spec/UML/2.5.1/PDF",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q43",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En Jakarta Persistence 3.2, ¿qué anotación identifica el atributo de clave primaria simple de una entidad?",
    "options": [
      "@GeneratedValue",
      "@Id",
      "@Version",
      "@Column"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Indica una estrategia de generación de valores para una clave que se identifica aparte.",
      "",
      "Identifica el atributo dedicado a detectar conflictos de actualización optimista.",
      "Configura una columna de la tabla y no la convierte por sí sola en clave primaria."
    ],
    "explanation": "La anotación @Id identifica el atributo que actúa como clave primaria de la entidad.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, apartado 11.1.22",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q44",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "¿Qué anotación de Jakarta REST 4.0 indica los tipos de contenido que puede devolver un método de recurso?",
    "options": [
      "@Path",
      "@HeaderParam",
      "@Consumes",
      "@Produces"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Establece la ruta relativa del recurso.",
      "Vincula un parámetro con una cabecera de la petición.",
      "Especifica los tipos admitidos para el cuerpo de entrada.",
      ""
    ],
    "explanation": "La anotación declara los tipos de medios de la representación de salida.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta RESTful Web Services 4.0, apartado 3.5",
    "sourceUrl": "https://jakarta.ee/specifications/restful-ws/4.0/jakarta-restful-ws-spec-4.0",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q45",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En la inyección de dependencias de .NET se requiere una instancia nueva del servicio por cada resolución. ¿Qué registro proporciona esa duración?",
    "options": [
      "AddSingleton",
      "AddScoped",
      "AddTransient",
      "AddOptions"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La instancia única se comparte durante la vida del contenedor.",
      "Dentro del mismo ámbito vuelve a proporcionar la misma instancia.",
      "",
      "Habilita servicios de configuración mediante opciones y no define esa duración del servicio solicitado."
    ],
    "explanation": "La duración transitoria crea un servicio en cada petición al contenedor.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, duración de los servicios en .NET, duración de los servicios, Transient",
    "sourceUrl": "https://learn.microsoft.com/es-es/dotnet/core/extensions/dependency-injection/service-lifetimes",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q46",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Un servicio Jakarta REST 4.0 recibe la cabecera HTTP X-Oficina. ¿Qué anotación permite inyectar su valor en el parámetro String codigo de un método de recurso?",
    "options": [
      "@HeaderParam(\"X-Oficina\")",
      "@CookieParam(\"X-Oficina\")",
      "@QueryParam(\"X-Oficina\")",
      "@MatrixParam(\"X-Oficina\")"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esta opción extrae el valor de una cookie con ese nombre.",
      "Se buscaría un componente de la consulta incorporada a la URI.",
      "Un parámetro de matriz pertenece a un segmento de ruta, no a las cabeceras."
    ],
    "explanation": "La anotación lee la cabecera solicitada de la petición entrante.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta RESTful Web Services 4.0, parámetros de petición, HeaderParam",
    "sourceUrl": "https://jakarta.ee/specifications/restful-ws/4.0/jakarta-restful-ws-spec-4.0",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q47",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En Jakarta Persistence 3.2 se quiere convertir una instancia nueva de la entidad Oficina en gestionada para insertarla al sincronizar el contexto. ¿Qué operación se aplica directamente a esa instancia?",
    "options": [
      "detach",
      "refresh",
      "persist",
      "clear"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Separa una entidad gestionada del contexto de persistencia.",
      "Actualiza los atributos de una instancia gestionada a partir de la base.",
      "",
      "Separa el conjunto de entidades del contexto en lugar de incorporar una."
    ],
    "explanation": "persist incorpora la instancia nueva al contexto y programa su inserción.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, apartado 3.3.2",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q48",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Dos aplicaciones web distintas se despliegan en el mismo contenedor Jakarta Servlet 6.1. ¿Qué alcance tienen los atributos de un HttpSession de la primera aplicación?",
    "options": [
      "Son comunes a las aplicaciones del mismo servidor",
      "Se comparten con cada visitante de la primera aplicación",
      "Se pierden al finalizar la petición que los escribió",
      "Se limitan a la sesión en esa aplicación"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La coincidencia del servidor no comparte el objeto de sesión entre contextos.",
      "Los atributos de sesión pertenecen a una sesión concreta y no al ámbito global de la aplicación.",
      "El ámbito de una sesión puede extenderse a múltiples peticiones.",
      ""
    ],
    "explanation": "Las sesiones se circunscriben al contexto de la aplicación, incluso si se comparte un mecanismo de seguimiento.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Servlet 6.1, apartado 7.3",
    "sourceUrl": "https://jakarta.ee/specifications/servlet/6.1/jakarta-servlet-spec-6.1",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q49",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una consulta de entidades con seguimiento de EF Core obtiene dos veces la misma clave primaria dentro de un mismo DbContext. ¿Qué hace la resolución de identidad?",
    "options": [
      "Crea otra entidad gestionada con igual clave",
      "Cambia la clave primaria de la segunda fila",
      "Elimina la segunda fila de la base de datos",
      "Devuelve la misma instancia para esa identidad"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El contexto no realiza el seguimiento simultáneo de dos instancias para esa misma identidad.",
      "Materializar resultados no renumera registros para hacerlos distintos.",
      "Reutilizar una instancia en memoria no modifica las filas almacenadas.",
      ""
    ],
    "explanation": "El seguimiento localiza la entidad ya materializada y reutiliza su instancia para la misma clave.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, seguimiento de consultas en EF Core, resolución de identidad",
    "sourceUrl": "https://learn.microsoft.com/es-es/ef/core/querying/tracking",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q50",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "En C# una consulta LINQ to Objects filtra enteros pares de una lista con 2 y 3. Se llama a ToList() y después se añade 4 a la lista original. ¿Qué contiene la lista ya materializada?",
    "options": [
      "El 2 y el 4",
      "Solo el 2",
      "Solo el 4",
      "El 2 y el 3"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se obtendrían al volver a evaluar el filtro después de la inserción.",
      "",
      "El cuatro no existía cuando se materializó el resultado.",
      "El valor tres no cumple la condición de paridad."
    ],
    "explanation": "ToList ejecuta la consulta y fija un resultado separado antes de que se añada el cuatro.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, operaciones de consulta LINQ en C#, ejecución inmediata, ToList",
    "sourceUrl": "https://learn.microsoft.com/es-es/dotnet/csharp/linq/get-started/introduction-to-linq-queries",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q55",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una entidad gestionada tiene cambios locales todavía sin sincronizar. En una transacción se ejecuta con éxito refresh sobre ella. ¿Qué sucede con sus atributos persistentes?",
    "options": [
      "Se recargan desde la base, reemplazando los cambios locales",
      "Se desconecta la entidad del contexto de persistencia",
      "Se conservan los cambios locales y se crea otra instancia",
      "Se graban primero los valores locales como efecto de refresh"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Separar la instancia corresponde a detach.",
      "refresh actúa sobre la instancia existente y no produce una copia separada.",
      "La finalidad de refresh es volver a leer el estado persistido, no efectuar un volcado previo."
    ],
    "explanation": "La actualización desde la base sobrescribe el estado de la instancia gestionada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, apartado 3.3.5",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q56",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una acción de ASP.NET Core requiere dos atributos separados, [Authorize(Roles = \"Lectura\")] y [Authorize(Roles = \"Revision\")]. Suponiendo usuarios autenticados y sin otras políticas, ¿quién puede entrar?",
    "options": [
      "Quien tenga Revision y carezca de Lectura",
      "Quien pertenezca a ambos roles",
      "Quien tenga Lectura y carezca de Revision",
      "Quien tenga al menos uno de los dos roles"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La última anotación no sustituye al requisito que se declaró antes.",
      "",
      "Cumplir el primero no elimina la exigencia del segundo atributo.",
      "La alternativa entre roles se expresaría con una lista separada por comas dentro de un mismo atributo."
    ],
    "explanation": "Los dos requisitos independientes deben satisfacerse conjuntamente.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, autorización basada en roles en ASP.NET Core, ASP.NET Core, combinación de roles",
    "sourceUrl": "https://learn.microsoft.com/es-es/aspnet/core/security/authorization/roles",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q57",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Un departamento tiene muchos empleados y cada empleado referencia un departamento. En Jakarta Persistence 3.2 se modela una relación bidireccional ManyToOne/OneToMany. ¿Dónde reside el lado propietario de la relación?",
    "options": [
      "En ambos lados mediante dos atributos mappedBy",
      "En la entidad cuya tabla tenga menos filas",
      "En el atributo ManyToOne de Empleado",
      "En la colección OneToMany de Departamento"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El contrato define un propietario y un lado inverso, no dos referencias inversas.",
      "La cardinalidad observada en los datos no decide la propiedad del mapeo.",
      "",
      "La colección inversa usa mappedBy para indicar el atributo propietario."
    ],
    "explanation": "El lado con multiplicidad muchos, donde se declara ManyToOne, es propietario de la relación bidireccional.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, apartado 2.12.2",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T05-Q58",
    "topicId": "B3-T05",
    "blockId": "III",
    "statement": "Una consulta JPQL se ejecuta en una transacción a la que está unido el contexto, con FlushModeType.AUTO. ¿Qué debe garantizar el proveedor sobre los cambios pendientes que puedan afectar al resultado?",
    "options": [
      "Que sus efectos sean visibles al procesar la consulta",
      "Que se descarten los cambios pendientes antes de leer",
      "Que se confirme la transacción completa antes de consultar",
      "Que se desconecten primero las entidades modificadas"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Descartar esas modificaciones contradice la garantía de visibilidad.",
      "La visibilidad dentro de la transacción no requiere ejecutar commit.",
      "Separar las entidades no es un requisito del modo AUTO."
    ],
    "explanation": "AUTO requiere visibilidad de los cambios pertinentes. El proveedor puede sincronizar o conseguirlo por otros medios.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Jakarta Persistence 3.2, apartado 3.11.2",
    "sourceUrl": "https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q43",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "¿Qué elemento de SOAP 1.2 representa un error de procesamiento dentro del cuerpo del mensaje?",
    "options": [
      "Fault",
      "Detail",
      "Header",
      "Envelope"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Detail aporta información adicional dentro de un fallo, no el fallo completo.",
      "La cabecera aloja bloques de información auxiliar.",
      "La envoltura delimita el mensaje completo, tenga o no errores."
    ],
    "explanation": "Fault aporta la estructura definida para comunicar un fallo SOAP.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, SOAP 1.2, parte 1, apartado 5.4",
    "sourceUrl": "https://www.w3.org/TR/soap12-part1/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q44",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "En WSDL 2.0, ¿qué componente describe de forma abstracta el conjunto de operaciones ofrecidas por un servicio?",
    "options": [
      "Endpoint",
      "Binding",
      "Types",
      "Interface"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Un extremo corresponde a un punto de acceso asociado a una vinculación.",
      "La vinculación concreta detalles de protocolo y formato de los mensajes.",
      "Los tipos se ocupan de las estructuras de datos empleadas por el contrato.",
      ""
    ],
    "explanation": "La interfaz agrupa operaciones abstractas y sus intercambios sin fijar una dirección de despliegue.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WSDL 2.0, parte 1, apartado 2.2.1",
    "sourceUrl": "https://www.w3.org/TR/wsdl20/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q45",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un sistema utiliza un modelo para registrar solicitudes y otro optimizado para consultar expedientes. ¿Qué patrón separa comandos y consultas?",
    "options": [
      "Cache-Aside",
      "CQRS",
      "Sidecar",
      "Circuit Breaker"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Carga los datos en caché bajo demanda, sin exigir modelos separados.",
      "",
      "Aísla capacidades auxiliares en un proceso o contenedor junto al principal.",
      "Interrumpe temporalmente las llamadas a una dependencia que falla."
    ],
    "explanation": "CQRS permite que lectura y escritura dispongan de modelos y tratamientos diferenciados.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft, patrones de arquitectura de nube, patrón CQRS",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/patterns/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q46",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un servicio admite PDF de hasta 5 MiB. Recibe uno de 9 MiB con tipo correcto y lo rechaza específicamente por su tamaño. ¿Qué estado HTTP lo comunica?",
    "options": [
      "415 Unsupported Media Type",
      "414 URI Too Long",
      "411 Length Required",
      "413 Content Too Large"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El PDF es un formato admitido por el servicio.",
      "El límite se refiere a la longitud del identificador y no al tamaño del PDF.",
      "Este estado indica la necesidad de aportar la longitud, no que la informada sea excesiva.",
      ""
    ],
    "explanation": "El servidor rechaza la petición porque su contenido supera el límite que está dispuesto a procesar.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.5.14",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q47",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Una app móvil solicita un resumen. Un intermediario consulta padrón, tasas y expedientes y entrega una única respuesta combinada. ¿Qué patrón describe esta función?",
    "options": [
      "Elección de líder",
      "Transacción de compensación",
      "Cola de mensajes fallidos",
      "Agregación en puerta de enlace"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La coordinación de réplicas para designar un responsable no compone respuestas.",
      "Compensar implica corregir efectos previos de una secuencia fallida.",
      "La cola apartaría mensajes que no han podido procesarse.",
      ""
    ],
    "explanation": "La puerta reúne los resultados de distintos servicios para reducir los intercambios con el cliente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft, patrones de arquitectura de nube, patrón de agregación de puertas de enlace",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/patterns/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q48",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "El servicio de informes agota sus conexiones con frecuencia. Se le reserva un grupo independiente para que las altas conserven sus propios recursos. ¿Qué patrón se está aplicando?",
    "options": [
      "Mamparo (Bulkhead)",
      "Publicación y suscripción",
      "Vista materializada",
      "Reintento (Retry)"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Distribuir eventos a suscriptores no garantiza aislamiento de capacidad.",
      "Guardar el resultado de una consulta no asigna recursos separados a los consumidores.",
      "Repetir una llamada no aísla los grupos de conexiones de cada servicio."
    ],
    "explanation": "La separación en compartimentos limita la propagación del agotamiento de recursos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft, patrones de arquitectura de nube, patrón de mamparo",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/patterns/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q49",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "En un mensaje SOAP 1.2 que atraviesa intermediarios se quiere indicar el papel del nodo al que se dirige un bloque de cabecera. ¿Qué atributo se utiliza?",
    "options": [
      "encodingStyle",
      "role",
      "mustUnderstand",
      "relay"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Describe las convenciones de codificación utilizadas en el contenido.",
      "",
      "Señala si es obligatorio comprender y procesar un bloque dirigido al nodo.",
      "Controla el reenvío del bloque en ciertas situaciones de intermediación."
    ],
    "explanation": "El valor de role identifica el papel SOAP al que está dirigido el bloque.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, SOAP 1.2, parte 1, apartado 5.2.2",
    "sourceUrl": "https://www.w3.org/TR/soap12-part1/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q50",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Una API usa Problem Details para explicar en lenguaje humano la causa concreta de un fallo de validación individual. ¿En qué miembro estándar se incluye esa explicación específica?",
    "options": [
      "detail",
      "title",
      "status",
      "type"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El título resume el tipo de problema y se mantiene estable entre incidencias del mismo tipo.",
      "Contiene un código numérico de estado HTTP.",
      "Identifica la clase de problema mediante una referencia URI."
    ],
    "explanation": "detail describe la incidencia concreta y puede orientar sobre cómo corregirla.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9457 (Detalles de problemas en las API HTTP), apartado 3.1.4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9457.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q55",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Se intenta confirmar una reserva por una API. Otra operación ya ha asignado la plaza y el cliente puede elegir otra. Sin cabeceras condicionales, ¿qué estado HTTP representa el conflicto con el estado actual del recurso?",
    "options": [
      "503 Service Unavailable",
      "412 Precondition Failed",
      "409 Conflict",
      "401 Unauthorized"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El servicio responde y no consta una indisponibilidad temporal del servidor.",
      "No se ha evaluado una precondición aportada en las cabeceras del cliente.",
      "",
      "Indicaría ausencia de credenciales de autenticación válidas."
    ],
    "explanation": "La petición no se puede completar por un conflicto con el estado actual que el cliente puede resolver.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9110 (Semántica HTTP), apartado 15.5.10",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q56",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Después de abrir un interruptor de circuito y agotarse el tiempo de espera, se desea comprobar la recuperación evitando una avalancha. ¿Qué hace en estado semiabierto?",
    "options": [
      "Reenvía de golpe las solicitudes acumuladas",
      "Considera recuperado el servicio sin hacer comprobaciones",
      "Deja pasar un número limitado de solicitudes de prueba",
      "Traslada la operación a una transacción distribuida"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Liberar toda la carga pondría en riesgo la recuperación del servicio.",
      "El vencimiento del plazo permite probar, no acredita por sí mismo la recuperación.",
      "",
      "La transición del interruptor no cambia el modelo transaccional del servicio."
    ],
    "explanation": "La fase semiabierta estima si la dependencia se ha recuperado antes de restablecer el tráfico normal.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft, patrón de interruptor de circuito, estado semiabierto",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/patterns/circuit-breaker",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q57",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Un nodo SOAP 1.2 recibe un bloque dirigido a un rol que desempeña. El bloque lleva mustUnderstand=\"true\" y el nodo desconoce su semántica. ¿Cómo debe reaccionar?",
    "options": [
      "Eliminar el bloque y procesar el cuerpo",
      "Transformar el bloque en una cabecera opcional",
      "Generar un fallo MustUnderstand",
      "Generar un fallo VersionMismatch"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ignorar el bloque sería incompatible con su carácter obligatorio para ese rol.",
      "El receptor no puede rebajar unilateralmente la obligatoriedad indicada por el emisor.",
      "",
      "La versión de la envoltura no es la causa del problema de comprensión."
    ],
    "explanation": "El nodo destinatario ha encontrado una extensión obligatoria que no comprende y debe notificar ese fallo.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, SOAP 1.2, parte 1, apartados 5.2.3 y 5.4.8",
    "sourceUrl": "https://www.w3.org/TR/soap12-part1/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T06-Q58",
    "topicId": "B3-T06",
    "blockId": "III",
    "statement": "Una respuesta con detalles de problema HTTP omite el miembro type. ¿Qué valor se asume por defecto según RFC 9457?",
    "options": [
      "La URI de la solicitud original",
      "about:blank",
      "El valor del miembro instance",
      "La cadena vacía"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El recurso solicitado no se convierte implícitamente en el identificador de un tipo de problema.",
      "",
      "instance identifica una incidencia concreta y no sustituye al tipo omitido.",
      "La especificación establece una URI predeterminada en vez de una cadena vacía."
    ],
    "explanation": "En ausencia de type se asume about:blank, que no añade una semántica especial al código de estado.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 9457 (Detalles de problemas en las API HTTP), apartados 3.1.1 y 4.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc9457.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q43",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Un formulario HTML debe admitir observaciones de texto en varias líneas. ¿Qué elemento proporciona de forma nativa este control editable?",
    "options": [
      "output",
      "textarea",
      "option",
      "datalist"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Presenta el resultado de un cálculo o de una acción del usuario.",
      "",
      "Define un elemento de una lista de opciones.",
      "Contiene sugerencias que puede utilizar otro control."
    ],
    "explanation": "Este control está diseñado para editar texto plano multilínea.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, elementos de formulario, elemento textarea",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/form-elements.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q44",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En CSS, ¿qué selector identifica un párrafo p inmediatamente posterior a un h2 con el mismo progenitor?",
    "options": [
      "h2 p.destacado",
      "h2 p:first-child",
      "h2 + p",
      "p + h2"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La separación por espacio busca descendientes de h2 y añade una condición de clase.",
      "Se buscaría un descendiente que fuera primer hijo, no un hermano.",
      "",
      "La selección se realizaría sobre el encabezado precedido por el párrafo."
    ],
    "explanation": "El signo más exige que el segundo elemento sea el hermano inmediatamente siguiente al primero.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Selectors Level 4, apartado 14.3, combinador de hermanos adyacentes",
    "sourceUrl": "https://www.w3.org/TR/selectors-4/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q45",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "¿Qué referencia de entidad predefinida de XML 1.0 representa el carácter ampersand en texto normal?",
    "options": [
      "&lt;",
      "&gt;",
      "&quot;",
      "&amp;"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La referencia lt representa el signo menor que.",
      "La referencia gt representa el signo mayor que.",
      "La entidad quot se sustituye por una comilla doble.",
      ""
    ],
    "explanation": "La entidad amp produce el carácter & dentro del contenido analizado.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, XML 1.0, quinta edición, apartado 4.6",
    "sourceUrl": "https://www.w3.org/TR/xml/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q46",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Una lista ul tiene un manejador de clic y se pulsa un span dentro de un li. Sin árbol de sombra, ¿a qué objeto apunta event.currentTarget mientras se ejecuta ese manejador?",
    "options": [
      "Al elemento li",
      "Al objeto document",
      "Al elemento span",
      "Al elemento ul"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Ser un antecesor intermedio no convierte a li en el objeto del manejador de ul.",
      "El evento puede propagarse hasta el documento, pero la llamada actual pertenece a la lista.",
      "El origen directo del clic corresponde a target en el escenario descrito.",
      ""
    ],
    "explanation": "currentTarget es el destino sobre el que se está invocando el manejador en ese instante.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, DOM Standard, interfaz Event, currentTarget",
    "sourceUrl": "https://dom.spec.whatwg.org/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q47",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En JavaScript se ejecuta «const v = [3, 0, 5, 2]; const r = v.filter(x => x > 2);». ¿Qué contiene r?",
    "options": [
      "[true, false, true, false]",
      "[0, 2]",
      "[3, 5]",
      "[3, 5, 2]"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Esos booleanos serían el resultado de aplicar map al predicado.",
      "Se han conservado los elementos que incumplen el filtro.",
      "",
      "El valor dos no cumple una comparación estrictamente mayor que dos."
    ],
    "explanation": "filter conserva en orden los elementos para los que la condición es verdadera.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ECMA-262, ECMAScript 2025, apartado 23.1.3, Array.prototype.filter",
    "sourceUrl": "https://262.ecma-international.org/16.0/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q48",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Un elemento XML se escribe «<oficina id=\"3\" id=\"4\"/>». ¿Qué problema presenta?",
    "options": [
      "La etiqueta vacía requiere cierre separado",
      "El valor numérico debe ir fuera de comillas",
      "Los atributos deben aparecer tras un nodo de texto",
      "Se repite el nombre de un atributo"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La sintaxis abreviada con barra final permite representar un elemento vacío.",
      "Los valores de atributo de XML deben delimitarse con comillas.",
      "Se declaran dentro de la etiqueta, antes de cualquier contenido del elemento.",
      ""
    ],
    "explanation": "XML prohíbe que un mismo nombre de atributo aparezca dos veces en la misma etiqueta inicial o vacía.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, XML 1.0, quinta edición, apartado 3.1, unicidad de atributos",
    "sourceUrl": "https://www.w3.org/TR/xml/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q49",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Se envía un formulario HTML con dos casillas marcadas y habilitadas. Ambas tienen name=\"idioma\" y sus valores son \"es\" y \"ca\" en ese orden. Con codificación application/x-www-form-urlencoded y sin otros controles con nombre, ¿qué se envía?",
    "options": [
      "idioma1=es&idioma2=ca",
      "idioma=ca",
      "idioma=es&idioma=ca",
      "idioma=es,ca"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El navegador no añade sufijos numéricos a los nombres de las casillas.",
      "La segunda casilla no sobrescribe la entrada de la primera.",
      "",
      "La serialización no agrega los valores mediante comas."
    ],
    "explanation": "Cada casilla marcada aporta su propia entrada con el mismo nombre, respetando el orden de los controles.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "WHATWG, HTML, infraestructura de formularios, construcción de la lista de entradas",
    "sourceUrl": "https://html.spec.whatwg.org/multipage/form-control-infrastructure.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q50",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Los hijos elemento de una sección son, en orden, h2, p, p, div y p. ¿Qué posiciones de esa lista selecciona «p:nth-child(odd)», contando desde 1?",
    "options": [
      "1, 3 y 5",
      "3 y 5",
      "2, 3 y 5",
      "2 y 5"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Aunque la primera posición es impar, corresponde al encabezado h2.",
      "",
      "Esta lista incluye todos los párrafos y olvida la condición de paridad.",
      "Serían el primer y tercer párrafo al contar solo elementos p con nth-of-type."
    ],
    "explanation": "Se comprueba la posición entre todos los hermanos elemento y después la condición de ser párrafo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Selectors Level 4, apartado 13.3.1, nth-child",
    "sourceUrl": "https://www.w3.org/TR/selectors-4/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q55",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En JavaScript se ejecuta «const v = [2, 3, 4]; const r = v.reduce((a, x) => a * x, 2);». ¿Qué valor toma r?",
    "options": [
      "48",
      "11",
      "24",
      "12"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Sumar el valor inicial y los elementos cambia el operador de la función.",
      "Corresponde al producto de los elementos si se ignora el valor inicial dos.",
      "Es el producto de los dos últimos elementos y omite ambos factores iniciales."
    ],
    "explanation": "El acumulador empieza en dos y se multiplica por dos, tres y cuatro sucesivamente.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ECMA-262, ECMAScript 2025, apartado 23.1.3, Array.prototype.reduce",
    "sourceUrl": "https://262.ecma-international.org/16.0/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q56",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "Se procesa «<a xmlns:p=\"urn:uno\"><b xmlns:p=\"urn:dos\"><p:x/></b><p:y/></a>». ¿Qué espacios de nombres corresponden a x e y, respectivamente?",
    "options": [
      "urn:dos y urn:dos",
      "urn:dos y urn:uno",
      "urn:uno y urn:dos",
      "urn:uno y urn:uno"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La redefinición interna no se propaga al hermano que está fuera de b.",
      "",
      "Se han invertido los ámbitos de las declaraciones exterior e interior.",
      "El enlace local de p sobre b también se aplica a sus descendientes."
    ],
    "explanation": "La declaración interior sustituye al prefijo mientras se está dentro de b. Al salir vuelve a estar vigente la exterior.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Namespaces in XML 1.0, apartado 6.1, ámbito de prefijos",
    "sourceUrl": "https://www.w3.org/TR/xml-names/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q57",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "En JavaScript se declara «const a = [10, 20, 30, 40, 50]; const b = a.slice(-4, -1);». ¿Qué array resulta en b?",
    "options": [
      "[20, 30, 40]",
      "[20, 30, 40, 50]",
      "[30, 40]",
      "[10, 20, 30, 40]"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Incluir la posición de fin añade indebidamente el último elemento.",
      "El índice inicial forma parte del segmento copiado.",
      "La posición −4 empieza en veinte y no en el primer elemento."
    ],
    "explanation": "Los índices relativos se convierten en 1 y 4. El primero se incluye y el último se excluye.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ECMA-262, ECMAScript 2025, apartado 23.1.3, Array.prototype.slice",
    "sourceUrl": "https://262.ecma-international.org/16.0/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T07-Q58",
    "topicId": "B3-T07",
    "blockId": "III",
    "statement": "¿Qué especificidad tiene el selector «main:is(#panel, .caja) p.aviso», expresada como identificadores, clases y tipos?",
    "options": [
      "1, 1, 2",
      "1, 2, 2",
      "0, 2, 2",
      "1, 1, 3"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se han sumado las dos alternativas de :is en lugar de escoger la más específica.",
      "La presencia del identificador en la lista de :is determina un peso mayor que la clase.",
      "La propia pseudoclase :is no añade un tercer selector de tipo."
    ],
    "explanation": ":is adopta el peso máximo de sus argumentos. Se añaden la clase aviso y los tipos main y p.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Selectors Level 4, apartado 15, especificidad",
    "sourceUrl": "https://www.w3.org/TR/selectors-4/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q43",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una lección en vídeo pregrabada incluye narración y sonidos necesarios para comprenderla. No es una alternativa a un texto. ¿Qué exige el criterio 1.2.2 de WCAG 2.2?",
    "options": [
      "Una descripción oral de las imágenes",
      "Subtítulos sincronizados con el audio",
      "Una miniatura con texto alternativo",
      "Un control para ampliar el vídeo"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La audiodescripción aporta por audio información visual y cubre otra necesidad.",
      "",
      "La descripción de una imagen fija no reproduce la narración ni los sonidos.",
      "Aumentar el tamaño de la imagen no hace perceptible el contenido sonoro."
    ],
    "explanation": "Los subtítulos permiten percibir el contenido sonoro relevante al mismo tiempo que las imágenes.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.2.2",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q44",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una persona abre varios trámites en distintas pestañas. ¿Qué propiedad debe tener el título de cada página según WCAG 2.2?",
    "options": [
      "Repetir la misma marca en cada pestaña como texto único",
      "Incluir el nombre de quien desarrolló la página",
      "Describir su tema o propósito",
      "Contener la dirección URL completa como único texto"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Una marca común aislada no diferencia el contenido concreto.",
      "Identificar al autor no explica la función del trámite.",
      "",
      "Una ruta técnica opaca no describe necesariamente el propósito de la página."
    ],
    "explanation": "Un título informativo permite distinguir qué trámite se abrió en cada pestaña.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.4.2",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q45",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "El foco de teclado entra en un editor incrustado, pero para salir es imprescindible pulsar el ratón. ¿Qué barrera se ha producido?",
    "options": [
      "Una falta de subtítulos",
      "Una trampa de teclado",
      "Una pérdida del contraste de texto",
      "Un cambio de idioma sin identificar"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "No interviene contenido sonoro sincronizado.",
      "",
      "La dificultad está en abandonar el editor y no en distinguir el texto.",
      "El problema no depende de la lengua del contenido."
    ],
    "explanation": "Se debe poder abandonar el componente con el teclado e informar de las teclas si el método no es convencional.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.1.2",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q46",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "En un formulario se detecta automáticamente una fecha de nacimiento imposible. ¿Qué respuesta cumple directamente la identificación de errores de WCAG 2.2?",
    "options": [
      "Hacer vibrar el teléfono brevemente",
      "Borrar el valor y dejar el campo vacío",
      "Mostrar un aviso genérico de envío fallido",
      "Identificar el campo y describir el error en texto"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Una señal táctil aislada no identifica el campo ni describe el error.",
      "El borrado no comunica cuál era la causa del fallo.",
      "No se vincula el error con la fecha ni se explica el problema.",
      ""
    ],
    "explanation": "La persona debe saber tanto qué elemento contiene el error como en qué consiste.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.3.1",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q47",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un botón muestra «Guardar borrador». ¿Qué nombre accesible de los siguientes satisface el criterio de etiqueta en el nombre?",
    "options": [
      "Registrar documento pendiente",
      "Conservar cambios provisionales",
      "Guardar borrador del trámite",
      "Guardar el documento"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se sustituyen las dos palabras presentes en el botón.",
      "Una paráfrasis puede tener sentido, pero omite el texto visible que pronuncia el usuario.",
      "",
      "Comparte el verbo, pero se ha perdido la palabra borrador."
    ],
    "explanation": "Contiene las palabras visibles en el mismo orden y permite usarlas en comandos de voz.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.5.3",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q48",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un selector abre automáticamente otra página cuando recibe el foco al tabular. ¿Qué actuación corrige el incumplimiento del criterio 3.2.1?",
    "options": [
      "Esperar a que el usuario active la navegación",
      "Retrasar la navegación automática medio segundo",
      "Añadir una animación durante la redirección",
      "Abrir otra pestaña al recibir el foco"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La demora no modifica la causa del cambio de página.",
      "El efecto visual no evita la navegación disparada por el foco.",
      "Cambiar de pestaña también puede cambiar el contexto sin activación."
    ],
    "explanation": "El mero hecho de recibir foco no debe provocar un cambio de contexto.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.2.1",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q49",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una página en español incorpora un párrafo completo de prosa en francés. ¿Qué marcado identifica el cambio de idioma de forma programática?",
    "options": [
      "<p lang=\"fr\">",
      "<p title=\"fr\">",
      "<p class=\"fr\">",
      "<p dir=\"ltr\">"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El título proporciona información complementaria, no establece el idioma.",
      "El nombre de una clase CSS no comunica por sí mismo el idioma del pasaje.",
      "La dirección de escritura de izquierda a derecha no identifica la lengua."
    ],
    "explanation": "El atributo lang identifica la lengua del pasaje para tecnologías como los lectores de pantalla.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 3.1.2",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q50",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una lista muestra enlaces aislados «Descargar» sin ningún contexto asociado que permita distinguir su destino. ¿Qué cambio permite conocer su propósito?",
    "options": [
      "Incluir en cada enlace el nombre del archivo que se descarga",
      "Agruparlos en una lista con el título «Archivos»",
      "Asignar a cada enlace un tono diferente del mismo color",
      "Hacer que cada enlace abra una ventana distinta"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La categoría general sigue sin distinguir un documento de otro.",
      "Las variaciones cromáticas no informan del documento de destino.",
      "La forma de apertura no permite anticipar el destino de cada enlace."
    ],
    "explanation": "El propósito se puede determinar por el texto propio de cada enlace.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.4.4",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q55",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Una acción de puntero se ejecuta al presionar y no permite cancelar ni deshacer. Completarla al presionar no es esencial. ¿Qué cambio satisface la alternativa de cancelación antes de completar la acción?",
    "options": [
      "Ejecutarla al presionar y emitir un sonido de aviso",
      "Mantener la activación al presionar y agrandar el botón",
      "Ejecutarla al entrar el puntero en la zona",
      "Ejecutarla al soltar dentro del control y permitir salir antes"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El sonido confirma un efecto que el usuario ya no puede cancelar.",
      "Un blanco más grande no proporciona la posibilidad de abortar.",
      "La acción se anticipa todavía más a la decisión del usuario.",
      ""
    ],
    "explanation": "Se puede mover el puntero fuera y soltarlo para abortar antes de activar la acción.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.5.2",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q56",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "En una prueba de espaciado de texto WCAG 2.2 se aplican conjuntamente los ajustes establecidos. ¿Qué valor mínimo de separación entre letras debe poder soportarse sin pérdida de contenido o funcionalidad?",
    "options": [
      "0,16 veces el tamaño de fuente",
      "2 veces el tamaño de fuente",
      "1,5 veces el tamaño de fuente",
      "0,12 veces el tamaño de fuente"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El valor 0,16 em se aplica a la separación entre palabras.",
      "Dos veces el tamaño de fuente se emplea en el espacio posterior al párrafo.",
      "La relación de 1,5 corresponde a la altura de línea.",
      ""
    ],
    "explanation": "La separación entre letras se prueba al menos con 0,12 em.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.4.12",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q57",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Un ejercicio no esencialmente cronometrado elige cumplir el criterio de tiempo ajustable mediante ampliaciones. ¿Qué combinación mínima de aviso y oportunidades de ampliación satisface esa vía?",
    "options": [
      "10 segundos para actuar y 10 ampliaciones",
      "20 segundos para actuar y 5 ampliaciones",
      "20 segundos para actuar y 10 ampliaciones",
      "30 segundos para actuar y 3 ampliaciones"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El número de oportunidades es adecuado, pero el tiempo de respuesta es insuficiente.",
      "El aviso concede el tiempo preciso, pero solo permite la mitad de ampliaciones.",
      "",
      "Dar más tiempo de reacción no compensa la falta de oportunidades."
    ],
    "explanation": "La persona debe disponer de al menos veinte segundos para ampliar mediante una acción sencilla y poder hacerlo al menos diez veces.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 2.2.1",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T08-Q58",
    "topicId": "B3-T08",
    "blockId": "III",
    "statement": "Al pasar el puntero sobre un término aparece una ficha informativa creada por la página. La ficha tapa otro texto y no informa de un error. ¿Qué conjunto de comportamientos exige WCAG 2.2 para ese contenido adicional?",
    "options": [
      "Mantenerlo encima del texto hasta que se recargue la página y cambiar su color",
      "Poder descartarlo, pasar el puntero sobre él y mantenerlo visible mientras proceda",
      "Ocultarlo en dos segundos, bloquear el puntero y conservar el foco del enlace",
      "Cerrarlo al salir del término, impedir su selección y anunciarlo con un sonido"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Al ocultar contenido se necesita una forma de descartarlo sin exigir una recarga.",
      "",
      "Un temporizador breve impide leer el contenido al ritmo necesario.",
      "No se permite llevar el puntero desde el término hasta la información adicional."
    ],
    "explanation": "Debe poder cerrarse sin desplazar el foco o el puntero, admitir el paso del puntero a la ficha y persistir hasta una condición válida de cierre.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, WCAG 2.2, criterio 1.4.13",
    "sourceUrl": "https://www.w3.org/TR/WCAG22/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q43",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Según la Guía Scrum de 2020, ¿cuál es la duración máxima del Daily Scrum?",
    "options": [
      "30 minutos",
      "60 minutos",
      "5 minutos",
      "15 minutos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Media hora duplica el tiempo acotado del evento diario.",
      "Una hora supera el límite con independencia de la duración del Sprint.",
      "Puede terminar antes, pero cinco minutos no es la duración límite definida.",
      ""
    ],
    "explanation": "Los desarrolladores disponen de quince minutos para inspeccionar el progreso hacia el objetivo del Sprint y adaptar el plan.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Guía Scrum 2020, versión española, apartado Daily Scrum",
    "sourceUrl": "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q44",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "En Git se desea consultar una línea por commit con identificador abreviado y asunto. ¿Qué orden lo consigue directamente?",
    "options": [
      "git log --patch",
      "git log --name-only",
      "git log --oneline",
      "git log --stat"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Incluye las diferencias introducidas por los commits.",
      "Muestra nombres de ficheros además de la información del historial.",
      "",
      "Añade estadísticas de los ficheros modificados en cada cambio."
    ],
    "explanation": "La opción combina presentación en una línea e identificadores abreviados.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git log, opción --oneline",
    "sourceUrl": "https://git-scm.com/docs/git-log",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q45",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "¿Qué identifica el Manifiesto Ágil como principal medida de progreso de un proyecto de software?",
    "options": [
      "Software funcionando",
      "Total de horas registradas",
      "Volumen de especificaciones aprobadas",
      "Número de informes de seguimiento"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La dedicación contabilizada mide esfuerzo y no el resultado operativo.",
      "Una especificación aceptada puede seguir pendiente de implementación.",
      "La producción de informes no implica que la funcionalidad esté disponible."
    ],
    "explanation": "La entrega de funcionalidad operativa permite apreciar el avance real del producto.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Manifiesto Ágil, principios, principios del Manifiesto Ágil",
    "sourceUrl": "https://agilemanifesto.org/iso/es/principles.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q46",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se quiere crear en Git una etiqueta anotada v1.0 sobre HEAD con el mensaje «Entrega». ¿Qué orden expresa esa operación?",
    "options": [
      "git tag v1.0 HEAD",
      "git tag -a v1.0 -m \"Entrega\"",
      "git tag -v v1.0",
      "git tag -l v1.0"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "En la configuración predeterminada crea una referencia ligera sin mensaje de anotación.",
      "",
      "Verificar una etiqueta existente no genera una anotación nueva.",
      "La opción de listado busca las etiquetas que coinciden con el patrón."
    ],
    "explanation": "La opción -a solicita un objeto de etiqueta anotada y -m proporciona su mensaje.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git tag, opciones -a y -m",
    "sourceUrl": "https://git-scm.com/docs/git-tag",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q47",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Un equipo Scrum define el estado de calidad que debe alcanzar el trabajo para formar parte del incremento. ¿Qué compromiso está estableciendo?",
    "options": [
      "Orden del Product Backlog",
      "Definición de Hecho",
      "Objetivo del Producto",
      "Objetivo del Sprint"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Priorizar los elementos pendientes no define las condiciones para darlos por terminados.",
      "",
      "Describe una situación futura del producto que orienta la planificación a largo plazo.",
      "El objetivo da sentido al trabajo elegido para la iteración, no fija el estado de calidad del incremento."
    ],
    "explanation": "Expone formalmente el estado que debe presentar el incremento para satisfacer las medidas de calidad del producto.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Guía Scrum 2020, versión española, compromisos de los artefactos",
    "sourceUrl": "https://scrumguides.org/docs/scrumguide/v2020/2020-Scrum-Guide-Spanish-European.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q48",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se corrige un fallo del cálculo de tasas y se repite exactamente el caso que antes lo desencadenaba para comprobar la corrección. ¿Qué prueba se realiza por su objetivo inmediato?",
    "options": [
      "Carga",
      "Confirmación",
      "Regresión",
      "Compatibilidad"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La prueba de carga evalúa el rendimiento bajo un volumen de uso previsto.",
      "",
      "La regresión se centra en efectos adversos provocados por el cambio en otras funcionalidades o en las que funcionaban.",
      "La repetición del caso no contrasta entornos ni coexistencia de productos."
    ],
    "explanation": "La prueba de confirmación intenta verificar que el defecto concreto ya ha sido corregido.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 2.2.3",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q49",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Una matriz de GitHub Actions contiene seis combinaciones independientes. Se quiere limitar a dos los trabajos simultáneos de esa matriz. ¿Qué propiedad se fija en 2 dentro de strategy?",
    "options": [
      "timeout-minutes",
      "runs-on",
      "fail-fast",
      "max-parallel"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El tiempo máximo no restringe el número de ejecuciones concurrentes.",
      "Selecciona el entorno en el que debe ejecutarse el trabajo.",
      "Esta opción gobierna la cancelación tras un fallo de la matriz.",
      ""
    ],
    "explanation": "La propiedad limita el número de trabajos de la matriz que pueden ejecutarse a la vez.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "GitHub Docs, sintaxis de flujos de trabajo de GitHub Actions, jobs.<job_id>.strategy.max-parallel",
    "sourceUrl": "https://docs.github.com/es/actions/reference/workflows-and-actions/workflow-syntax",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q50",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "La tarifa de un trámite depende de combinar exención, presentación en plazo y condición de familia numerosa. Se desea verificar cada regla factible y su salida. ¿Qué técnica de caja negra resulta más directa?",
    "options": [
      "Prueba de transición de estados",
      "Cobertura de ramas",
      "Cobertura de sentencias",
      "Tabla de decisión"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Lleva el foco a eventos y evolución del estado, que aquí no se han definido.",
      "Analiza las transferencias de control internas de la implementación.",
      "Se orienta a ejecutar instrucciones del código y no a enumerar reglas de negocio.",
      ""
    ],
    "explanation": "Cada columna puede representar una combinación de condiciones y las acciones que corresponden.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 4.2.3",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q55",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Un fichero llamado guia.md cambió de nombre en el pasado. ¿Qué orden permite seguir su historia anterior al renombrado para ese único fichero?",
    "options": [
      "git log --stat -- guia.md",
      "git log --grep=guia.md",
      "git log --follow -- guia.md",
      "git log --author=guia.md"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Las estadísticas por ruta no activan por sí mismas el seguimiento del nombre anterior.",
      "Busca texto en los mensajes de commit, no sigue cambios de ruta.",
      "",
      "El filtro de autor busca coincidencias en las identidades de quienes escribieron los commits."
    ],
    "explanation": "La opción --follow continúa la historia del fichero al detectar el cambio de nombre.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Git, documentación de git log, opción --follow",
    "sourceUrl": "https://git-scm.com/docs/git-log",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q56",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Se prueba un único campo entero que admite de 10 a 20, ambos incluidos. Se definen tres particiones, por debajo, dentro y por encima. ¿Qué conjunto mínimo cubre las tres particiones?",
    "options": [
      "9, 15 y 21",
      "9, 10 y 19",
      "8, 9 y 21",
      "10, 15 y 20"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Falta una entrada que supere el máximo permitido.",
      "No aparece ningún representante del intervalo válido.",
      "Los tres valores están en la misma partición válida."
    ],
    "explanation": "Cada caso representa una región diferente del dominio, incluidas las dos regiones inválidas.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 4.2.1",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q57",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "Una matriz de GitHub Actions combina tres sistemas operativos, dos versiones de Java y dos perfiles. Se excluye un par concreto de sistema y versión para ambos perfiles. Sin inclusiones adicionales, ¿cuántos trabajos quedan?",
    "options": [
      "10",
      "8",
      "6",
      "11"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Quitar cuatro descartaría un sistema operativo entero con sus dos versiones.",
      "Este total eliminaría todas las combinaciones de una de las versiones.",
      "Contar una sola exclusión ignora que el perfil puede tomar dos valores."
    ],
    "explanation": "Las tres dimensiones producen doce combinaciones. La exclusión elimina dos, una por cada perfil.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "GitHub Docs, sintaxis de flujos de trabajo de GitHub Actions, jobs.<job_id>.strategy.matrix.exclude",
    "sourceUrl": "https://docs.github.com/es/actions/reference/workflows-and-actions/workflow-syntax",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B3-T09-Q58",
    "topicId": "B3-T09",
    "blockId": "III",
    "statement": "En un programa alcanzable y con ramas de decisión se consigue el 100 % de cobertura de ramas. ¿Qué cobertura queda garantizada por inclusión según ISTQB CTFL?",
    "options": [
      "El 100 % de los caminos posibles",
      "El 100 % de las reglas funcionales especificadas",
      "El 100 % de cobertura de sentencias",
      "El 100 % de las combinaciones de condiciones"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Distintas secuencias de ramas pueden quedar sin recorrer aunque se cubra cada rama.",
      "La cobertura estructural no demuestra que se hayan implementado o verificado todos los requisitos.",
      "",
      "Ejecutar ambos resultados de una decisión compuesta no recorre necesariamente todas las combinaciones."
    ],
    "explanation": "La cobertura completa de ramas incluye la ejecución de todas las sentencias alcanzables.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "ISTQB, programa de pruebas CTFL v4.0.1, apartado 4.3.2",
    "sourceUrl": "https://istqb.org/?sdm_process_download=1&download_id=3345",
    "reviewedOn": "2027-01-02",
    "active": true
  }
]
