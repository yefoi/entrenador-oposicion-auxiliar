import type { Question } from '../../domain/types.ts'

export const practica1Bloque2: Question[] = [
  {
    "id": "B2-T01-Q43",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Al representar datos en Base32 según RFC 4648, ¿cuántos bits de información aporta cada símbolo del alfabeto, excluido el relleno?",
    "options": [
      "6 bits",
      "8 bits",
      "5 bits",
      "4 bits"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Seis posiciones corresponden al alfabeto Base64.",
      "Un octeto permitiría distinguir 256 valores.",
      "",
      "Con cuatro bits solo caben los 16 valores de Base16."
    ],
    "explanation": "Cinco posiciones binarias distinguen 32 valores diferentes.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4648 (Base16, Base32 y Base64), apartado 6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4648.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q44",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "En la arquitectura RV32I, ¿qué registro devuelve el valor cero aunque una instrucción intente escribir en él?",
    "options": [
      "x0",
      "x1",
      "x31",
      "x2"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se usa convencionalmente para guardar la dirección de retorno.",
      "El registro de índice más alto también admite datos.",
      "Suele actuar como puntero de pila y es modificable."
    ],
    "explanation": "Sus 32 bits están fijados a cero por la propia arquitectura.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, apartado 1.1.1",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q45",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "¿Qué rango decimal puede representar una unidad char de Java SE 21?",
    "options": [
      "De 0 a 1.114.111",
      "De 0 a 65.535",
      "De 0 a 255",
      "De −32.768 a 32.767"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Ese límite corresponde a U+10FFFF, no a una unidad UTF-16 aislada.",
      "",
      "Un rango de 256 valores solo requiere ocho bits.",
      "Es el intervalo de short, que sí representa negativos."
    ],
    "explanation": "Un char es una unidad UTF-16 de 16 bits sin signo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 4.2.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q46",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Al validar un flujo UTF-8, ¿qué dos bits iniciales debe tener cada octeto de continuación?",
    "options": [
      "11",
      "01",
      "10",
      "00"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Un prefijo de unos consecutivos puede iniciar una secuencia multiocteto.",
      "El bit superior cero identifica igualmente un carácter de un octeto.",
      "",
      "Ese inicio representa un carácter ASCII de un solo octeto."
    ],
    "explanation": "Los octetos que siguen al inicial tienen el patrón binario 10xxxxxx.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 3629 (UTF-8), apartado 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3629.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q47",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Un dispositivo almacena 1 GiB. ¿Cuántos bytes lo separan de 1 GB decimal?",
    "options": [
      "48.576.000",
      "24.000.000",
      "1.073.741.824",
      "73.741.824"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Esta diferencia compara mil MiB con mil MB, en lugar de un GiB y un GB.",
      "Restar 1.024 y 1.000 como si cada unidad intermedia fuera un millón de bytes mezcla escalas.",
      "Es la capacidad total de un GiB antes de restar el GB decimal.",
      ""
    ],
    "explanation": "La diferencia entre 2 elevado a 30 y 10 elevado a 9 es 73.741.824 bytes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "IEC 60027-2, prefijos binarios (NIST), prefijos binarios",
    "sourceUrl": "https://physics.nist.gov/cuu/Units/binary.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q48",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "El registro x6 contiene 0x80000000 en RV32I. ¿Qué valor deja SRLI x5, x6, 1 en el registro destino x5?",
    "options": [
      "0x80000001",
      "0x40000000",
      "0xC0000000",
      "0x00000000"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se ha conservado el bit alto y añadido un uno al extremo opuesto.",
      "",
      "Replicar el bit de signo sería propio de SRAI.",
      "Se perdería el bit alto con un desplazamiento a la izquierda, no a la derecha."
    ],
    "explanation": "El desplazamiento lógico a la derecha introduce un cero en la posición superior.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, apartado 1.1.4",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q49",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Se codifica un único octeto en Base64 estándar con relleno. ¿Qué terminación completa el grupo de cuatro caracteres?",
    "options": [
      "Un signo de igualdad",
      "Tres signos de igualdad",
      "Cuatro signos de igualdad",
      "Dos signos de igualdad"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Un solo signo completa la codificación de dos octetos de entrada.",
      "Un símbolo de seis bits no alcanza para representar el octeto.",
      "Un grupo formado íntegramente por relleno no puede representar los datos.",
      ""
    ],
    "explanation": "Ocho bits requieren dos símbolos de datos y dejan dos posiciones de relleno.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4648 (Base16, Base32 y Base64), apartado 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4648.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q50",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Un sensor entrega el patrón 0xFFFE. Interpretado como entero short de Java de 16 bits, ¿qué valor decimal tiene?",
    "options": [
      "−1",
      "65.534",
      "−32.766",
      "−2"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El valor menos uno tendría los dieciséis bits a uno.",
      "Ese valor ignora que short tiene signo.",
      "Esa lectura trata el bit superior como signo separado de la magnitud.",
      ""
    ],
    "explanation": "El patrón vale 65.534 sin signo y se resta 65.536 al interpretarlo en complemento a dos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 4.2.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q55",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Una instrucción LUI de RV32I carga en x7 el inmediato hexadecimal 0x12345. ¿Cómo queda el registro destino?",
    "options": [
      "0x12345000",
      "0x00012345",
      "0x01234500",
      "0x12345004"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El inmediato no se copia en los veinte bits inferiores.",
      "Desplazar ocho posiciones deja cuatro ceros binarios de menos.",
      "La carga del inmediato superior no suma el tamaño de la instrucción."
    ],
    "explanation": "LUI coloca los veinte bits del inmediato en la parte alta y deja doce ceros debajo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, apartado 1.1.4",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q56",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "En RV32I, x1 vale 0xFFFFFFFF y x2 vale 1. Se ejecutan SLT x3, x1, x2 y SLTU x4, x1, x2. ¿Qué par decimal se obtiene en los destinos x3 y x4?",
    "options": [
      "1 y 1",
      "0 y 0",
      "1 y 0",
      "0 y 1"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La segunda comparación no trata 0xFFFFFFFF como un negativo.",
      "La primera instrucción sí reconoce que menos uno es menor que uno.",
      "",
      "Se ha atribuido a SLT la comparación sin signo y a SLTU la comparación con signo."
    ],
    "explanation": "Con signo se compara −1 con 1, pero sin signo el primer valor es 4.294.967.295.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, apartado 1.1.4",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q57",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "El contador de programa de RV32I vale 0x00001010 cuando se ejecuta AUIPC x5, 0x00002. ¿Qué valor queda en x5?",
    "options": [
      "0x00002000",
      "0x00003010",
      "0x00003014",
      "0x00001012"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se ha calculado el inmediato superior sin sumar el PC.",
      "",
      "El cálculo ha usado el PC de la siguiente instrucción de cuatro bytes.",
      "Sumar dos directamente olvida el desplazamiento del inmediato."
    ],
    "explanation": "AUIPC suma al PC de la propia instrucción el inmediato desplazado doce bits, que aquí vale 0x2000.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, apartado 1.1.4",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T01-Q58",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "En una representación Base16 de cuatro octetos, se lee 41 00 20 FF. Si se concatenan sus bits, ¿cuántos bits a uno hay en total?",
    "options": [
      "11",
      "13",
      "7",
      "10"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Asignar a 0x41 cuatro unos en vez de dos aumenta el resultado en dos.",
      "Contar solo un grupo de cuatro unos de 0xFF omite el otro nibble.",
      "Dejar fuera el único bit activo de 0x20 da diez."
    ],
    "explanation": "0x41 aporta dos unos, 0x00 ninguno, 0x20 uno y 0xFF ocho. La suma es once.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4648 (Base16, Base32 y Base64), apartado 8",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4648.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q43",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una cámara USB incorpora un micrófono. Con permisos para acceder a ambos, ¿qué atributo de MediaDeviceInfo permite reconocer que dos entradas pertenecen al mismo dispositivo físico?",
    "options": [
      "deviceId",
      "groupId",
      "kind",
      "label"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El identificador individual distingue las entradas de audio y de vídeo.",
      "",
      "Expresa la clase de dispositivo y difiere entre el micrófono y la cámara.",
      "El nombre legible de cada entrada puede variar y no identifica su agrupación física."
    ],
    "explanation": "Los componentes que pertenecen al mismo dispositivo físico comparten un identificador de grupo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, interfaz MediaDeviceInfo",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q44",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "En un trabajo IPP, ¿qué atributo solicita orientación vertical o apaisada?",
    "options": [
      "media",
      "sides",
      "orientation-requested",
      "number-up"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Selecciona el soporte de impresión.",
      "Determina las caras impresas y la forma de volteo.",
      "",
      "Controla las páginas lógicas que se colocan por cara."
    ],
    "explanation": "Permite indicar la orientación deseada de las páginas impresas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.2.10",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q45",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "En una captura de vídeo web, ¿qué restricción expresa la proporción entre anchura y altura?",
    "options": [
      "resizeMode",
      "aspectRatio",
      "frameRate",
      "sampleRate"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Indica el modo de recorte y escalado admitido.",
      "",
      "Mide la cadencia temporal de las imágenes.",
      "La tasa de muestreo se aplica a pistas de audio."
    ],
    "explanation": "La relación de aspecto compara las dos dimensiones de la imagen.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, MediaTrackConstraints",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q46",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una web móvil captura un documento colocado detrás del teléfono. ¿Qué valor de facingMode solicita una cámara orientada hacia el entorno?",
    "options": [
      "right",
      "user",
      "environment",
      "left"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Solicita una orientación lateral hacia la derecha.",
      "Pediría una cámara orientada a quien maneja el teléfono.",
      "",
      "Describe una cámara dirigida hacia el lado izquierdo del usuario."
    ],
    "explanation": "La orientación hacia el entorno corresponde a la cara opuesta a la persona usuaria.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, VideoFacingModeEnum",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q47",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una impresora continúa procesando un trabajo pero se quiere saber si admite otros nuevos. ¿Qué atributo IPP responde directamente a esa pregunta?",
    "options": [
      "printer-state",
      "printer-is-accepting-jobs",
      "job-state",
      "queued-job-count"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Indica el estado operativo, que puede ser de procesamiento aun con la admisión cerrada.",
      "",
      "Refleja la situación de un trabajo particular.",
      "Cuenta trabajos en cola y no expresa si se aceptarán más."
    ],
    "explanation": "Su valor booleano informa de la admisión de trabajos con independencia del estado de impresión.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.4.23",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q48",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "En una videoconferencia RTP, ¿qué campo de 32 bits identifica a la fuente de sincronización de un flujo?",
    "options": [
      "M",
      "CC",
      "PT",
      "SSRC"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El bit de marcador señala un suceso significativo definido por el perfil.",
      "El contador CC indica cuántas fuentes contribuyentes se enumeran.",
      "El tipo de carga caracteriza el formato del contenido transportado.",
      ""
    ],
    "explanation": "Cada flujo se identifica por su SSRC dentro de la sesión RTP.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 3550 (RTP y RTCP), apartado 5.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3550.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q49",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una tableta dibuja iconos con cuatro colores y se quiere exportar un PNG de color indexado con la menor profundidad admitida que represente los cuatro índices. ¿Qué profundidad se necesita?",
    "options": [
      "2 bits",
      "1 bit",
      "4 bits",
      "8 bits"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Solo hay dos combinaciones para seleccionar entradas de la paleta.",
      "Se dispondría de dieciséis índices, más de los mínimos necesarios.",
      "Un octeto permitiría 256 índices y no es la opción más compacta."
    ],
    "explanation": "Dos bits por índice proporcionan cuatro combinaciones. El tipo de color indexado admite esa profundidad.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, PNG Specification (Third Edition), apartado 11.2.2, IHDR",
    "sourceUrl": "https://www.w3.org/TR/png-3/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q50",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Se envían cuatro trabajos IPP idénticos salvo por la prioridad. ¿Qué valor de job-priority expresa mayor prioridad?",
    "options": [
      "99",
      "50",
      "100",
      "1"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Es muy alto, pero aún existe un nivel superior.",
      "Cincuenta es un valor intermedio de la escala.",
      "",
      "El uno representa la prioridad mínima, pese a ser el primer entero permitido."
    ],
    "explanation": "IPP asigna el valor 100 a la prioridad más elevada de la escala.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.2.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q55",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "La pista de audio de una cámara informa de sampleRate = 48000 y channelCount = 2. ¿Cuántas muestras individuales se generan entre ambos canales en 0,5 segundos?",
    "options": [
      "24.000",
      "12.000",
      "96.000",
      "48.000"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se ha contado un solo canal durante el medio segundo.",
      "Se ha dividido la tasa entre dos canales en vez de contarla en cada uno.",
      "Corresponde a ambos canales durante un segundo entero.",
      ""
    ],
    "explanation": "Cada canal aporta 24.000 muestras en medio segundo. La suma de los dos da 48.000.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, MediaTrackSettings",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q56",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Un flujo RTP usa un reloj de 90.000 Hz. Dos imágenes consecutivas se muestrean con 40 ms de diferencia. Si no hay desbordamiento, ¿cuánto aumenta la marca de tiempo?",
    "options": [
      "3.600",
      "90.000",
      "40",
      "2.250"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El salto completo equivale a un segundo del reloj de muestreo.",
      "La marca emplea unidades del reloj RTP, no milisegundos.",
      "Dividir 90.000 por 40 confunde la duración del intervalo con una tasa por segundo."
    ],
    "explanation": "Cuarenta milisegundos son 0,04 segundos. Multiplicar por 90.000 da 3.600 unidades.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 3550 (RTP y RTCP), apartado 5.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3550.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q57",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Los documentos de un trabajo IPP suman 2.049 octetos en el formato de entrada. ¿Qué valor debe reflejar job-k-octets si se conoce ese tamaño exacto?",
    "options": [
      "3",
      "2.049",
      "1",
      "2"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El atributo no se expresa directamente en octetos.",
      "Una unidad de 1.024 octetos no cubre el tamaño indicado.",
      "Truncar el cociente deja sin contabilizar el octeto sobrante."
    ],
    "explanation": "Se divide el total de octetos por 1.024 y se redondea hacia arriba. El último octeto abre una tercera unidad.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.3.17.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T02-Q58",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una aplicación va a guardar una imagen PNG en color verdadero con canal alfa. ¿Qué pareja de tipo de color y profundidad por muestra admite la cabecera IHDR para ese formato?",
    "options": [
      "Tipo 2 y 16 bits",
      "Tipo 6 y 4 bits",
      "Tipo 4 y 16 bits",
      "Tipo 6 y 16 bits"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El tipo 2 representa color verdadero sin canal alfa explícito.",
      "El tipo de color es el adecuado, pero no admite muestras de cuatro bits.",
      "El tipo 4 añade alfa a una escala de grises, no a tres componentes de color.",
      ""
    ],
    "explanation": "El tipo 6 incluye rojo, verde, azul y alfa con muestras de 8 o 16 bits.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "W3C, PNG Specification (Third Edition), apartado 11.2.2, IHDR",
    "sourceUrl": "https://www.w3.org/TR/png-3/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q43",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En JSON, ¿qué carácter separa el nombre de una propiedad de su valor dentro de un objeto?",
    "options": [
      "Signo igual",
      "Punto y coma",
      "Coma",
      "Dos puntos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El símbolo de asignación de otros lenguajes no pertenece a esta producción JSON.",
      "Este separador de sentencias no actúa como separador de nombre y valor.",
      "La coma separa miembros sucesivos del objeto.",
      ""
    ],
    "explanation": "Los dos puntos enlazan el nombre escrito como cadena con el valor que le sigue.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8259 (JSON), apartado 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8259.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q44",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Un fichero sigue la convención CSV descrita en RFC 4180. ¿Qué carácter separa dos campos consecutivos de un registro?",
    "options": [
      "Tabulador",
      "Coma",
      "Retorno de carro",
      "Barra vertical"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Un tabulador como separador caracteriza al formato TSV.",
      "",
      "El retorno de carro interviene en la separación entre registros.",
      "La barra vertical se utiliza en otras variantes de texto delimitado."
    ],
    "explanation": "El formato descrito usa comas como delimitadores de campo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4180 (CSV), apartado 2",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4180.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q45",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En Java SE 21, ¿qué devuelve peekFirst() al consultar una Deque de cadenas vacía?",
    "options": [
      "El entero cero",
      "Una excepción NoSuchElementException",
      "null",
      "Una cadena vacía"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El método devuelve una referencia al tipo de elemento y no un contador.",
      "El método getFirst es el que lanza esa excepción en una cola vacía.",
      "",
      "Una cadena de longitud cero sería un elemento real de la colección."
    ],
    "explanation": "La consulta mediante peekFirst indica la ausencia de elementos devolviendo null.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, interfaz Deque, método peekFirst",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q46",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Para hallar distancias mínimas en número de aristas desde un origen en un grafo no ponderado, se exploran primero los vecinos directos, después los situados a dos pasos. ¿Qué recorrido se utiliza?",
    "options": [
      "En anchura",
      "En orden simétrico",
      "En profundidad",
      "En postorden"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El orden simétrico intercala la raíz entre los dos subárboles de un árbol binario.",
      "Profundizar por una rama puede alejarse del origen antes de visitar todos sus vecinos.",
      "El postorden procesa un nodo tras recorrer sus descendientes."
    ],
    "explanation": "La búsqueda en anchura descubre vértices por niveles crecientes de distancia.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, breadth-first search",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q47",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Se valida la matriz JSON [3, \"3\", null, false]. ¿Qué dictamen se ajusta al estándar?",
    "options": [
      "Es válida y contiene cuatro elementos",
      "Es válida y contiene tres elementos",
      "Es inválida por el uso de false",
      "Es inválida por mezclar tipos"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El literal null ocupa una posición aunque represente ausencia de valor.",
      "El booleano en minúsculas es un literal JSON válido.",
      "La gramática de una matriz no exige homogeneidad."
    ],
    "explanation": "JSON permite mezclar números, cadenas, nulos y booleanos en la misma matriz.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 8259 (JSON), apartado 5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8259.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q48",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Se quiere comprobar la integridad de los datos descomprimidos de un miembro gzip. ¿Qué campo del final del miembro contiene su suma de comprobación?",
    "options": [
      "MTIME",
      "CRC32",
      "ISIZE",
      "FLG"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Indica el momento de la última modificación de los datos originales.",
      "",
      "Registra el tamaño original módulo 2 elevado a 32.",
      "El octeto de indicadores informa de las partes opcionales de la cabecera."
    ],
    "explanation": "El campo final CRC32 se calcula sobre los datos originales sin comprimir.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Especificación del formato gzip, RFC 1952, apartado 2.3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1952.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q49",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En un montículo binario mínimo almacenado en el vector v con índices desde cero, ¿en qué índice está el padre de v[10]?",
    "options": [
      "4",
      "21",
      "9",
      "5"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El índice 2 × 10 + 1 sitúa al hijo izquierdo si existe.",
      "La posición previa del vector puede ser un hermano y no el padre.",
      "Dividir directamente entre dos corresponde al esquema de índices desde uno."
    ],
    "explanation": "Con índices desde cero el padre se calcula mediante la parte entera de (10 − 1) / 2.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, binary heap",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q50",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Un registro CSV contiene el texto «A, B,C» y utiliza coma como separador. Aplicando RFC 4180 sin limpieza adicional, ¿cuál es el segundo campo?",
    "options": [
      "Un campo vacío antes de B",
      "La letra B seguida de espacio",
      "La letra B sin espacios",
      "Un espacio seguido de B"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La combinación de coma y espacio inicia un solo campo que también contiene la letra.",
      "El espacio precede a la B en la entrada y no se cambia de posición.",
      "Se habría aplicado una eliminación adicional del espacio inicial.",
      ""
    ],
    "explanation": "Los espacios se consideran parte del campo. El carácter después de la primera coma se conserva antes de la letra B.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "RFC 4180 (CSV), apartado 2, punto 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4180.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q55",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En Java SE 21, una PriorityQueue de enteros tiene orden natural. ¿Qué garantía ofrece su iterador respecto al orden en que devuelve los elementos?",
    "options": [
      "Recorre primero los números mayores",
      "Conserva el orden de inserción",
      "Entrega los elementos en orden ascendente",
      "Carece de orden de recorrido garantizado"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El iterador tampoco ofrece un orden descendente.",
      "La cola prioritaria no garantiza un recorrido FIFO.",
      "Extraer repetidamente la cabeza no equivale a usar el iterador.",
      ""
    ],
    "explanation": "La prioridad determina la cabeza de la cola, pero el iterador no promete un orden concreto.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, PriorityQueue, métodos de iteración",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q56",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Se insertan 8, 3, 10, 6, 4 y 7 en un árbol binario de búsqueda inicialmente vacío y sin reequilibrar. ¿Qué secuencia produce su recorrido en preorden?",
    "options": [
      "4, 7, 6, 3, 10, 8",
      "8, 3, 6, 4, 7, 10",
      "3, 4, 6, 7, 8, 10",
      "8, 3, 10, 6, 4, 7"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se han colocado las raíces después de sus hijos, como en postorden.",
      "",
      "El orden creciente corresponde al recorrido simétrico del árbol de búsqueda.",
      "La exploración indicada atraviesa el árbol por niveles."
    ],
    "explanation": "Se visita primero la raíz 8, después todo el subárbol que empieza en 3 y finalmente 10.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, binary search tree, preorder traversal",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q57",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "La deque de enteros d empieza vacía. Se ejecutan d.push(5), d.offerLast(8), d.push(2) y d.pop(). ¿Qué par devuelven después d.peekFirst() y d.peekLast(), en ese orden?",
    "options": [
      "8 y 5",
      "2 y 5",
      "5 y 8",
      "2 y 8"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se invierte la orientación de las consultas al principio y al final.",
      "Se ha supuesto que pop retira la cola en vez de la cabeza.",
      "",
      "Se muestran los extremos antes de ejecutar la extracción."
    ],
    "explanation": "Las inserciones dejan [2, 5, 8]. pop retira el 2 por la cabeza y quedan los extremos 5 y 8.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, interfaz Deque, métodos push, offerLast, pop y peekLast",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T03-Q58",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Un único miembro gzip representa un flujo original de 4 GiB más 19 bytes. ¿Qué valor decimal contiene ISIZE en el pie de ese miembro?",
    "options": [
      "4.294.967.315",
      "20",
      "19",
      "4.294.967.295"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese es el tamaño real, que supera la capacidad del campo de 32 bits.",
      "El resto se calcula sobre 2 elevado a 32, no sobre su valor inmediatamente inferior.",
      "",
      "El campo no queda saturado en el máximo representable."
    ],
    "explanation": "El tamaño se expresa módulo 2 elevado a 32. Los 4 GiB forman una vuelta completa del contador.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Especificación del formato gzip, RFC 1952, apartado 2.3.1, ISIZE",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1952.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q43",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "En un sistema Linux convencional, ¿qué directorio contiene los archivos especiales que representan dispositivos?",
    "options": [
      "/dev",
      "/boot",
      "/tmp",
      "/home"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Contiene elementos necesarios para el arranque.",
      "Está destinado al almacenamiento temporal de archivos.",
      "Alberga habitualmente directorios personales de usuarios."
    ],
    "explanation": "Los nodos de dispositivo, como los de terminales y discos, se localizan en /dev.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, estructura del sistema de archivos, hier(7), /dev",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/hier.7.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q44",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "En Linux, ¿qué señal permite reanudar un proceso detenido mediante SIGSTOP?",
    "options": [
      "SIGCHLD",
      "SIGCONT",
      "SIGTERM",
      "SIGTSTP"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Comunica al proceso padre cambios de estado de sus hijos.",
      "",
      "Su finalidad ordinaria es solicitar la terminación.",
      "Produce una parada de control de trabajos."
    ],
    "explanation": "La acción de continuación permite proseguir a un proceso detenido.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, señales, signal(7), señales estándar",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/signal.7.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q45",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Una actividad Android vuelve del estado de pausa al de interacción en primer plano sin haber pasado por onStop(). ¿Qué método recibe?",
    "options": [
      "onResume()",
      "onDestroy()",
      "onRestart()",
      "onCreate()"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esta llamada corresponde a la destrucción de la instancia.",
      "La transición desde el estado detenido sería la que pasaría por onRestart.",
      "La instancia ya existe, por lo que no se está creando de nuevo."
    ],
    "explanation": "La reanudación tras una pausa vuelve a llevar la actividad al estado interactivo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Android Developers, ciclo de vida de una actividad, transición al estado reanudado",
    "sourceUrl": "https://developer.android.com/guide/components/activities/activity-lifecycle?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q46",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Un servicio de Windows debe controlar como una unidad varios procesos asociados. ¿Qué objeto Win32 se diseñó específicamente para ello?",
    "options": [
      "Fibra (fiber)",
      "Subproceso (thread)",
      "Grupo de subprocesos (thread pool)",
      "Objeto de trabajo (job)"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Una fibra es una unidad de ejecución gestionada manualmente por la aplicación.",
      "Un hilo es una unidad planificable de ejecución, no un contenedor de procesos.",
      "El grupo reutiliza trabajadores para ejecutar tareas asíncronas dentro de una aplicación.",
      ""
    ],
    "explanation": "Un job agrupa procesos y permite aplicar operaciones al conjunto asociado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, objetos de proceso e hilo en Windows, objetos de trabajo",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows/win32/procthread/processes-and-threads",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q47",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Al leer /proc/123/status, ¿qué campo de Linux indica el máximo de memoria virtual alcanzado durante la vida del proceso 123?",
    "options": [
      "VmRSS",
      "VmPeak",
      "VmSize",
      "VmHWM"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Muestra la cantidad residente actual.",
      "",
      "Describe el tamaño virtual actual y no el máximo histórico.",
      "Almacena el pico de memoria residente, distinto del espacio virtual."
    ],
    "explanation": "El pico de memoria virtual se recoge en VmPeak aunque el uso actual haya disminuido.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, memoria virtual de procesos, proc_pid_status(5), VmPeak",
    "sourceUrl": "https://man7.org/linux/man-pages/man5/proc_pid_status.5.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q48",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Un volumen Windows debe admitir enlaces simbólicos según la comparación de Microsoft entre estos cuatro sistemas. ¿Qué formato se selecciona?",
    "options": [
      "UDF",
      "exFAT",
      "NTFS",
      "FAT32"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La compatibilidad indicada para vínculos físicos en UDF no se extiende a los simbólicos.",
      "exFAT facilita el intercambio de archivos, pero no proporciona esos enlaces en la comparación.",
      "",
      "FAT32 carece de soporte para enlaces simbólicos en esta implementación."
    ],
    "explanation": "La tabla de Microsoft atribuye a NTFS la capacidad de crear enlaces simbólicos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, comparación de funciones de sistemas de archivos, tabla de funcionalidad",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows/win32/fileio/filesystem-functionality-comparison",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q49",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Un proceso POSIX hace fork() con un fichero regular abierto y un descriptor heredable. El hijo lee diez bytes con read(). ¿Qué ocurre con la posición de archivo observada a través del descriptor del padre?",
    "options": [
      "Se sitúa al final del fichero",
      "Permanece en el punto previo a la lectura",
      "Vuelve al principio del fichero",
      "Avanza también diez bytes"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Leer diez bytes no equivale a realizar un desplazamiento al final.",
      "Se duplican descriptores, pero no se crean dos posiciones de lectura independientes.",
      "Crear el proceso hijo no rebobina la descripción de archivo existente.",
      ""
    ],
    "explanation": "Los dos descriptores remiten a la misma descripción de archivo abierto y comparten el desplazamiento.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, fork, POSIX.1-2024, descriptores de archivo",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/fork.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q50",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Una aplicación Linux escribe en una tubería cuyo extremo de lectura ya está cerrado por todos los lectores. ¿Qué señal se genera por esa escritura?",
    "options": [
      "SIGALRM",
      "SIGFPE",
      "SIGPIPE",
      "SIGINT"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se asocia a la expiración de una alarma programada.",
      "Se relaciona con excepciones de operaciones aritméticas.",
      "",
      "Es la interrupción normalmente solicitada desde el terminal."
    ],
    "explanation": "La escritura sobre una tubería sin lectores origina la señal de tubería rota.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, señales, signal(7), señales estándar",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/signal.7.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q55",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Una app Android va a usar una función protegida por un permiso de ejecución que el usuario pudo revocar desde Ajustes. ¿Qué comprobación debe hacer antes de usarla?",
    "options": [
      "Consultar si la aplicación está en primer plano",
      "Comprobar el permiso en cada operación que lo necesite",
      "Confiar en la concesión del primer arranque",
      "Verificar que el dispositivo dispone del sensor"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Estar visible no acredita la concesión del permiso requerido.",
      "",
      "El usuario puede retirar posteriormente el acceso en la configuración del dispositivo.",
      "La presencia del hardware no equivale a autorización para acceder a él."
    ],
    "explanation": "Una concesión previa puede dejar de estar vigente y debe comprobarse al realizar la operación protegida.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Android Developers, permisos en Android, permisos en tiempo de ejecución",
    "sourceUrl": "https://developer.android.com/guide/topics/permissions/overview?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q56",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "En POSIX un proceso llama a waitpid(-12, &estado, 0), donde estado es un entero para recibir el resultado. ¿A qué hijos se limita la espera?",
    "options": [
      "Al hijo cuyo identificador de proceso sea 12",
      "A cualquier hijo del proceso que llama",
      "A los hijos del grupo actual con independencia de su número",
      "A los hijos cuyo grupo de procesos sea 12"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Para seleccionar el PID 12 el argumento debería ser positivo.",
      "El valor reservado para esperar cualquier hijo es −1.",
      "La selección del grupo del llamante se realiza pasando cero.",
      ""
    ],
    "explanation": "Un pid menor que −1 selecciona el grupo identificado por el valor absoluto del argumento.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, wait y waitpid, POSIX.1-2024, selección por pid",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/wait.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q57",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Un proceso POSIX tiene seis hilos y uno de ellos invoca fork() con éxito. Inmediatamente después de la creación, ¿cuántos hilos tiene el proceso hijo?",
    "options": [
      "Siete",
      "Cero",
      "Uno",
      "Seis"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El hilo que llama no se añade a una copia completa de los seis hilos.",
      "El hijo necesita el hilo replicado para regresar de fork y continuar ejecutándose.",
      "",
      "Se replica el espacio del proceso, pero no se reproducen todos los hilos en ejecución."
    ],
    "explanation": "El proceso nuevo contiene una réplica del hilo que hizo la llamada.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, fork, POSIX.1-2024, hilos heredados",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/fork.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T04-Q58",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Un proceso Linux de un solo hilo bloquea SIGUSR1 y recibe tres envíos de esa señal estándar antes de desbloquearla. Si tiene un manejador instalado y no hay más envíos, ¿cuántas entregas pendientes recibe al desbloquearla?",
    "options": [
      "Una",
      "Dos",
      "Tres",
      "Cero"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "No hay una ranura extra por el hecho de haberse enviado la señal tres veces.",
      "Se ha supuesto el comportamiento de las señales de tiempo real que sí se encolan.",
      "Bloquear la entrega es diferente de ignorar la señal recibida."
    ],
    "explanation": "Las señales estándar iguales no se encolan por separado mientras ya hay una instancia pendiente.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, señales, signal(7), cola de señales estándar",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/signal.7.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q43",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "¿Qué representación utiliza MongoDB para almacenar sus documentos?",
    "options": [
      "YAML",
      "XML",
      "BSON",
      "CSV"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "YAML expresa datos en texto y es habitual en configuración.",
      "El marcado con elementos y atributos no es el formato interno de MongoDB.",
      "",
      "Se trata de texto organizado en registros y campos separados."
    ],
    "explanation": "BSON es una representación binaria de documentos que admite tipos adicionales a los de JSON.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "MongoDB Manual, documentos BSON, Documents, BSON",
    "sourceUrl": "https://www.mongodb.com/docs/manual/core/document/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q44",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL se ha abierto una transacción explícita sin errores pendientes. ¿Qué orden confirma definitivamente sus cambios?",
    "options": [
      "ROLLBACK",
      "COMMIT",
      "SAVEPOINT",
      "BEGIN"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Deshace las modificaciones de la transacción abierta.",
      "",
      "Define un punto intermedio al que se puede regresar.",
      "Marca el comienzo de un bloque de transacción."
    ],
    "explanation": "COMMIT cierra la transacción y confirma las modificaciones realizadas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, transacciones, apartado 3.4",
    "sourceUrl": "https://www.postgresql.org/docs/18/tutorial-transactions.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q45",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En condiciones normales y sin elecciones en curso, ¿qué miembro de un conjunto de réplicas MongoDB acepta las escrituras de las aplicaciones?",
    "options": [
      "Árbitro",
      "Miembro oculto secundario",
      "Secundario",
      "Primario"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Participa en elecciones y no mantiene una copia de los datos de usuario.",
      "El atributo oculto no convierte al secundario en receptor de escrituras ordinarias.",
      "Los secundarios aplican las operaciones replicadas desde el primario.",
      ""
    ],
    "explanation": "El primario recibe las operaciones de escritura y registra los cambios para la replicación.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "MongoDB Manual, replicación, Replica Set Fundamentals",
    "sourceUrl": "https://www.mongodb.com/docs/manual/replication/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q46",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL, una tabla distribuye las filas en particiones según conjuntos explícitos de códigos de provincia. ¿Qué modalidad declarativa corresponde?",
    "options": [
      "ROUND ROBIN",
      "RANGE",
      "HASH",
      "LIST"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La distribución circular no es una modalidad declarativa nativa de PostgreSQL 18.",
      "RANGE define intervalos entre extremos, no listas de códigos concretos.",
      "El método hash reparte por módulo y resto de un valor calculado.",
      ""
    ],
    "explanation": "Cada partición enumera los valores admitidos para la clave de partición.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, particionamiento, apartado 5.12.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-partitioning.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q47",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Una aplicación consulta varias particiones de MongoDB mediante una interfaz que dirige la consulta a los fragmentos adecuados. ¿Qué componente desempeña esa función?",
    "options": [
      "Colección de usuario",
      "mongos",
      "Servidor de configuración",
      "Árbitro de réplica"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La colección agrupa documentos, pero no es el proceso de encaminamiento.",
      "",
      "Almacena metadatos de configuración que el encaminador utiliza.",
      "Interviene en la elección del primario y no distribuye las consultas."
    ],
    "explanation": "El proceso mongos sirve de encaminador de consultas para los clientes del clúster fragmentado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "MongoDB Manual, fragmentación, Sharded Cluster, Routing with mongos",
    "sourceUrl": "https://www.mongodb.com/docs/manual/sharding/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q48",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Un índice Hash de PostgreSQL 18 sobre una columna entera se quiere aprovechar directamente para una comparación simple. ¿Qué operador admite este método?",
    "options": [
      "Menor que (<)",
      "Mayor que (>)",
      "Distinto de (<>)",
      "Igualdad (=)"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Los códigos hash no preservan el orden requerido para buscar por un límite superior.",
      "Un código superior no garantiza un valor original superior.",
      "La desigualdad no forma parte de las operaciones de búsqueda del índice Hash.",
      ""
    ],
    "explanation": "El método Hash de PostgreSQL admite búsquedas por igualdad de la clave indexada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, tipos de índices, apartado 11.2.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/indexes-types.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q49",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Se indexan documentos formados por varios componentes y se necesita localizar las filas que contienen un término. ¿Qué método de PostgreSQL se describe expresamente como índice invertido?",
    "options": [
      "BRIN",
      "Hash",
      "GIN",
      "B-tree"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "BRIN resume propiedades de rangos de bloques físicos.",
      "Se basa en un código de dispersión para búsquedas de igualdad.",
      "",
      "El árbol B organiza entradas de acuerdo con un orden de comparación."
    ],
    "explanation": "GIN permite asociar las claves extraídas de valores compuestos a las filas que las contienen.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, tipos de índices, apartado 11.2.5",
    "sourceUrl": "https://www.postgresql.org/docs/18/indexes-types.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q50",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL 18 se solicita READ UNCOMMITTED. ¿Qué nivel implementado determina su comportamiento real?",
    "options": [
      "READ COMMITTED",
      "REPEATABLE READ",
      "Lectura de datos pendientes de confirmar",
      "SERIALIZABLE"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Ese nivel mantiene una instantánea estable para la transacción.",
      "Ese comportamiento teórico no se habilita con esta selección en PostgreSQL.",
      "La petición no activa las comprobaciones adicionales de serialización."
    ],
    "explanation": "PostgreSQL asigna el nivel solicitado al comportamiento de lectura confirmada y evita lecturas sucias.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, aislamiento de transacciones, apartado 13.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/transaction-iso.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q55",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En Redis 7 o posterior, una clave existe y carece de caducidad. ¿Qué opción de EXPIRE condiciona el cambio a que todavía no haya expiración asociada?",
    "options": [
      "LT",
      "NX",
      "XX",
      "GT"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "LT compara duraciones y también admite reducir una expiración ya existente.",
      "",
      "XX exige una caducidad previa en la clave.",
      "GT exige ampliar el vencimiento y considera infinita la duración de una clave persistente."
    ],
    "explanation": "En EXPIRE, NX exige que la clave existente aún no tenga tiempo de vida asignado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Redis, expiración de claves, EXPIRE, opciones NX y XX",
    "sourceUrl": "https://redis.io/docs/latest/commands/expire/",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q56",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL se crea la tabla inventario con una columna entera saldo y la única restricción CHECK (saldo > 0). ¿Qué ocurre al insertar NULL en saldo?",
    "options": [
      "Se acepta porque la condición produce un resultado nulo",
      "Se rechaza porque la condición produce falso",
      "Se almacena cero como sustituto del nulo",
      "Se crea implícitamente una restricción NOT NULL"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Comparar un nulo con cero da desconocido, no falso.",
      "La condición no define valores predeterminados ni transforma la fila.",
      "Las comprobaciones CHECK no generan por sí mismas esa restricción."
    ],
    "explanation": "CHECK se considera satisfecho cuando la expresión da verdadero o nulo. Para excluir nulos hace falta otra restricción.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, restricciones de integridad, apartado 5.5.1",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-constraints.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q57",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Una transacción SERIALIZABLE de PostgreSQL falla por una anomalía de serialización. ¿Qué estrategia de recuperación recomienda la documentación para la aplicación?",
    "options": [
      "Reintentar la transacción completa desde el principio",
      "Reutilizar los resultados leídos y omitir las consultas",
      "Confirmar los cambios anteriores al error con COMMIT",
      "Repetir la última orden dentro de la transacción fallida"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La nueva instantánea puede ofrecer resultados distintos que afecten a la decisión.",
      "Una transacción abortada no permite consolidar la parte ya ejecutada.",
      "El fallo invalida la ejecución y las decisiones previas podrían cambiar."
    ],
    "explanation": "La nueva ejecución debe repetir también las lecturas y decisiones de las que dependían las escrituras.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, aislamiento de transacciones, apartado 13.2.3",
    "sourceUrl": "https://www.postgresql.org/docs/18/transaction-iso.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T05-Q58",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En un particionamiento HASH de PostgreSQL con módulo 4 y restos 0 a 3, el valor de dispersión ya calculado es 29. ¿Qué resto selecciona la partición de destino?",
    "options": [
      "2",
      "0",
      "1",
      "3"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El siguiente valor de dispersión, 30, sí caería en la partición de resto dos.",
      "Solo los múltiplos de cuatro darían este resto.",
      "",
      "El mayor resto posible no es necesariamente el obtenido para esta clave."
    ],
    "explanation": "Al dividir 29 entre 4 se obtiene cociente 7 y resto 1. Se usa el resto del hash, no el valor original de la clave.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, particionamiento, apartado 5.12.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-partitioning.html",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q43",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Se quieren descubrir perfiles de uso de un portal a partir de sesiones sin etiquetas, agrupándolas por semejanza. ¿Qué técnica encaja?",
    "options": [
      "Agrupamiento en clústeres",
      "Regresión supervisada",
      "Clasificación supervisada",
      "Aprendizaje por refuerzo"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Una regresión supervisada necesita ejemplos con un objetivo numérico conocido.",
      "Se carece de las etiquetas que servirían para entrenar un clasificador.",
      "No se han definido acciones secuenciales ni recompensas para un agente."
    ],
    "explanation": "El agrupamiento descubre conjuntos de observaciones semejantes sin necesitar una clase preasignada.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Google, introducción al aprendizaje automático, aprendizaje no supervisado",
    "sourceUrl": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q44",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un agente ensaya distintas políticas en un simulador y aprende a maximizar la recompensa acumulada. ¿Qué familia de aprendizaje se aplica?",
    "options": [
      "Por clasificación binaria",
      "Por refuerzo",
      "Por agrupamiento",
      "Por regresión supervisada"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La tarea no consiste en asignar una de dos clases conocidas.",
      "",
      "Agrupar ejemplos por similitud no optimiza una secuencia de recompensas.",
      "El problema se plantea como interacción y retorno acumulado, no como ajuste de valores etiquetados."
    ],
    "explanation": "El agente adapta su política a partir de las consecuencias de sus acciones.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Google, introducción al aprendizaje automático, aprendizaje por refuerzo",
    "sourceUrl": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q45",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "En una estrella de actividad, ¿en qué clase de tabla se guardarían el nombre y la provincia de cada oficina para filtrar un informe?",
    "options": [
      "Hechos de tramitación",
      "Tabla de medidas DAX",
      "Tabla de parámetros de actualización",
      "Dimensión de oficinas"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La tabla de hechos conserva eventos y claves que apuntan a los atributos descriptivos.",
      "Las medidas representan cálculos y no un catálogo de oficinas.",
      "Los parámetros del proceso de carga no describen las entidades analizadas.",
      ""
    ],
    "explanation": "Los atributos descriptivos de oficina permiten agrupar y filtrar los hechos medidos.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, esquema en estrella en Power BI, tablas de dimensiones",
    "sourceUrl": "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q46",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "De 1.000 solicitudes, 990 son normales y 10 anómalas. Un modelo etiqueta las 1.000 como normales. ¿Qué exactitud global obtiene?",
    "options": [
      "0 %",
      "1 %",
      "99 %",
      "100 %"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Es el porcentaje de anomalías detectadas, no la proporción global de aciertos.",
      "Esa cifra refleja la proporción de ejemplos mal clasificados.",
      "",
      "Las diez anomalías clasificadas como normales son errores."
    ],
    "explanation": "Acierta 990 de los 1.000 casos, aunque no identifica ninguna anomalía.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, exactitud",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q47",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un almacén conserva una fila por combinación de oficina y mes con el total de trámites. ¿Qué desglose temporal se pierde si esa es la única fuente?",
    "options": [
      "Número de trámites por semestre",
      "Número de trámites por día",
      "Número de trámites por año",
      "Número de trámites por trimestre"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Sumar seis periodos mensuales permite obtener ese nivel de detalle.",
      "",
      "Los totales mensuales son aditivos a lo largo del año.",
      "Se pueden sumar los tres meses de cada trimestre."
    ],
    "explanation": "El agregado mensual elimina la distribución de los trámites entre los días del mes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, esquema en estrella en Power BI, granularidad de la tabla de hechos",
    "sourceUrl": "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q48",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un equipo ya ha fijado la arquitectura y los hiperparámetros. ¿Con qué conjunto reservado debe estimar el rendimiento final sobre datos nuevos?",
    "options": [
      "Con el conjunto usado para elegir los hiperparámetros",
      "Con duplicados de los ejemplos entrenados",
      "Con los ejemplos usados para ajustar los pesos",
      "Con el conjunto de prueba intacto"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La selección se ha adaptado a la validación y puede sesgar la estimación final.",
      "Duplicar observaciones vistas no constituye una evaluación independiente.",
      "Los datos de entrenamiento pueden proporcionar una estimación demasiado optimista.",
      ""
    ],
    "explanation": "La prueba independiente permite estimar la generalización sin intervenir en la selección del modelo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Google, conjuntos de entrenamiento, validación y prueba, conjuntos de entrenamiento, validación y prueba",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q49",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "En DAX se desea que DIVIDE devuelva −1 cuando el divisor sea cero. ¿Qué expresión utiliza correctamente su argumento alternativo?",
    "options": [
      "DIVIDE(-1, 0, 8)",
      "DIVIDE(8, -1, 0)",
      "DIVIDE(8, 0, -1)",
      "DIVIDE(0, 8, -1)"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Aquí se ha colocado el ocho como resultado alternativo.",
      "El divisor vale menos uno y se obtiene menos ocho.",
      "",
      "El denominador es ocho y la división ordinaria devuelve cero."
    ],
    "explanation": "El tercer argumento es una constante que se devuelve si la división es por cero.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, función DIVIDE de DAX, sintaxis y observaciones de DIVIDE",
    "sourceUrl": "https://learn.microsoft.com/es-es/dax/divide-function-dax",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q50",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Una evaluación revela que un generador reproduce sistemáticamente estereotipos de género en descripciones de profesiones. ¿Qué riesgo del perfil NIST AI 600-1 refleja de manera más directa?",
    "options": [
      "Integración de componentes",
      "Privacidad de datos",
      "Sesgo perjudicial",
      "Coste ambiental"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Las dependencias entre proveedores no explican por sí solas el patrón discriminatorio.",
      "No se ha descrito la revelación de datos personales en las salidas.",
      "",
      "Se refiere al consumo de recursos y otros efectos ambientales del sistema."
    ],
    "explanation": "La reproducción de estereotipos puede amplificar desigualdades sociales presentes en los datos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "NIST AI 600-1, perfil de IA generativa, apartado 2.6, sesgo perjudicial",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q55",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "De 200 expedientes realmente correctos, 14 generan una alerta equivocada. Hay además 10 alertas justificadas. ¿Cuál es la tasa de falsos positivos?",
    "options": [
      "7 %",
      "93 %",
      "58,33 %",
      "5 %"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "El complemento del siete por ciento representa la tasa de verdaderos negativos.",
      "Dividir 14 entre las 24 alertas da la proporción de alertas falsas, otra métrica.",
      "Dividir los diez avisos correctos por los negativos reales mezcla dos clases."
    ],
    "explanation": "El denominador son los 200 negativos reales. El cociente 14/200 vale 0,07.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, tasa de falsos positivos",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q56",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un clasificador tiene precisión positiva de 0,75 y sensibilidad de 0,50. ¿Qué puntuación F1 obtiene?",
    "options": [
      "0,60",
      "0,25",
      "0,375",
      "0,625"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La diferencia entre precisión y sensibilidad no es una medida armónica.",
      "El producto por sí solo no completa la fórmula de F1.",
      "Es la media aritmética de las dos métricas."
    ],
    "explanation": "La media armónica se calcula como 2 × 0,75 × 0,50 dividido entre 1,25.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, puntuación F1",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q57",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Una oficina cambia de región. Los trámites antiguos deben seguir agrupándose por la región válida en su fecha. ¿Qué solución corresponde a una dimensión de variación lenta de tipo 2?",
    "options": [
      "Duplicar cada trámite en las dos regiones",
      "Crear una nueva versión con otra clave sustituta y fechas de vigencia",
      "Sobrescribir la región en la fila existente",
      "Actualizar los hechos antiguos para apuntar a la oficina actual"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se contarían dos veces los mismos trámites y se falsearían las agregaciones.",
      "",
      "La actualización de tipo 1 pierde el valor anterior para los hechos históricos.",
      "Reasignar el pasado a la versión vigente destruye la lectura histórica solicitada."
    ],
    "explanation": "Cada versión mantiene sus atributos y los hechos se relacionan con la versión que les correspondía.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, esquema en estrella en Power BI, dimensiones de variación lenta, tipo 2",
    "sourceUrl": "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema",
    "reviewedOn": "2027-01-02",
    "active": true
  },
  {
    "id": "B2-T06-Q58",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un flujo selecciona variables por su relación con la etiqueta. Se va a validar mediante cinco pliegues. ¿Cómo evitar que la selección contamine la estimación?",
    "options": [
      "Reajustar el selector con las etiquetas de validación",
      "Elegir las variables con el conjunto de prueba final",
      "Seleccionar una vez con las etiquetas del conjunto completo",
      "Ajustar el selector dentro del entrenamiento de cada pliegue"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El conjunto de validación debe medir el rendimiento, no orientar la selección.",
      "Así se perdería la independencia de la evaluación final.",
      "Las etiquetas de las particiones reservadas influirían en las variables elegidas.",
      ""
    ],
    "explanation": "Una canalización puede ajustar la selección con la parte de entrenamiento y aplicar después esa transformación a la validación.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Convocatoria 2026 · Banco propio no oficial",
    "legalReference": "Scikit-learn, prácticas recomendadas y prevención de fugas de datos, apartado 12.2, preprocesamiento y validación cruzada",
    "sourceUrl": "https://scikit-learn.org/stable/common_pitfalls.html",
    "reviewedOn": "2027-01-02",
    "active": true
  }
]
