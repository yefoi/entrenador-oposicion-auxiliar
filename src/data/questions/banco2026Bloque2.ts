import type { Question } from '../../domain/types.ts'

export const banco2026Bloque2: Question[] = [
  {
    "id": "B2-T01-Q31",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "En una representación hexadecimal, ¿cuántos dígitos se necesitan para representar cada octeto completo?",
    "options": [
      "Dos",
      "Ocho",
      "Uno",
      "Cuatro"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Ocho es el número de dígitos necesarios en binario.",
      "Una cifra sola distingue dieciséis valores, no los 256 posibles.",
      "Cuatro dígitos hexadecimales representan dieciséis bits."
    ],
    "explanation": "Cada cifra hexadecimal representa cuatro bits y el octeto reúne ocho.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4648 (Base16, Base32 y Base64), apartado 8",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4648.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q32",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "En una CPU RV32I, ¿qué registro contiene la dirección de la instrucción actual?",
    "options": [
      "El puntero de pila, x2 por convenio",
      "El registro de retorno, x1 por convenio",
      "El contador de programa, pc",
      "El registro cero, x0"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Apunta a la pila según la convención de llamadas habitual.",
      "Guarda habitualmente una dirección de regreso, no la instrucción actual.",
      "",
      "El registro x0 se lee con el valor cero."
    ],
    "explanation": "El modelo de programación RV32I separa el contador de programa de los registros enteros.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, modelo de programación",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q33",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "¿Cuántos KiB de memoria hay en 3 MiB?",
    "options": [
      "3.000 KiB",
      "1.536 KiB",
      "3.145.728 KiB",
      "3.072 KiB"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se ha usado el factor decimal mil en lugar del binario.",
      "Corresponde a un MiB y medio.",
      "Esa cifra expresa el número de bytes, no de kibibytes.",
      ""
    ],
    "explanation": "Un MiB equivale a 1.024 KiB, por lo que tres suman 3.072 KiB.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "IEC 60027-2, prefijos binarios (NIST), mebibyte",
    "sourceUrl": "https://physics.nist.gov/cuu/Units/binary.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q34",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Un fichero UTF-8 contiene exactamente los caracteres A, ñ (U+00F1) y € (U+20AC), en ese orden, sin cabecera ni fin de línea. ¿Cuánto ocupa?",
    "options": [
      "5 bytes",
      "3 bytes",
      "7 bytes",
      "6 bytes"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Asignar dos bytes al euro se queda corto para U+20AC.",
      "El recuento de caracteres no da el tamaño de estos caracteres en UTF-8.",
      "La A pertenece a ASCII y requiere un byte, no dos.",
      ""
    ],
    "explanation": "A ocupa un byte, ñ ocupa dos y el signo del euro ocupa tres.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3629 (UTF-8), apartados 3 y 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3629.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q35",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Un procesador RV32I guarda en memoria una palabra de 32 bits con valor hexadecimal 0x12345678 en modo little-endian. ¿Qué octeto ocupa la dirección menor?",
    "options": [
      "0x34",
      "0x56",
      "0x78",
      "0x12"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Ese octeto es el tercero en orden creciente de direcciones.",
      "Es el segundo octeto almacenado en este orden.",
      "",
      "El byte más significativo iría primero en big-endian."
    ],
    "explanation": "En orden little-endian el byte menos significativo se guarda en la dirección más baja.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, instrucciones de carga y almacenamiento",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q36",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "En Java SE 21, ¿cuál de estos tipos primitivos almacena enteros de 64 bits con signo?",
    "options": [
      "double",
      "long",
      "int",
      "short"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Ocupa 64 bits pero usa representación de coma flotante.",
      "",
      "La representación de int tiene 32 bits.",
      "El tipo short dispone de 16 bits con signo."
    ],
    "explanation": "El rango de long corresponde a enteros con signo representados en 64 bits.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java Language Specification, Java SE 21, apartado 4.2.1",
    "sourceUrl": "https://docs.oracle.com/javase/specs/jls/se21/html/jls-4.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q37",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Un enlace entrega 250 Mbit/s útiles sostenidos. Con unidades decimales, ¿cuánto tarda en transferir 1 GB de datos?",
    "options": [
      "40 segundos",
      "4 segundos",
      "8 segundos",
      "32 segundos"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Cuarenta segundos a esa velocidad transmitirían 10.000 Mbit.",
      "Ese cálculo trata los bytes del archivo como bits.",
      "Sería el tiempo a 1 Gbit/s útil, cuatro veces más velocidad.",
      ""
    ],
    "explanation": "Un GB son 8.000 Mbit y al dividir entre 250 Mbit/s resultan 32 segundos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST, prefijos del Sistema Internacional, prefijos mega y giga",
    "sourceUrl": "https://www.nist.gov/pml/owm/metric-si-prefixes",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q38",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Un registro de RV32I recibe con LBU el octeto 0xFF de memoria. ¿Qué valor decimal obtiene?",
    "options": [
      "255",
      "65.535",
      "−1",
      "127"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Ese valor requiere dieciséis unos consecutivos.",
      "La extensión de signo de LB produciría ese valor para 0xFF.",
      "Es el máximo de un octeto con signo positivo, no el resultado de LBU."
    ],
    "explanation": "LBU extiende el byte con ceros a la izquierda y conserva el valor sin signo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, instrucciones de carga, LB y LBU",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q39",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Al representar seis octetos en Base64 estándar, sin saltos de línea, ¿qué longitud tendrá la cadena?",
    "options": [
      "6 caracteres",
      "8 caracteres",
      "12 caracteres",
      "10 caracteres"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "No se mantiene la longitud, porque cada símbolo codifica seis bits.",
      "",
      "Esa longitud correspondería a dos dígitos hexadecimales por byte.",
      "No procede añadir dos signos de relleno a dos grupos completos."
    ],
    "explanation": "Cada grupo completo de tres octetos se transforma en cuatro caracteres.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4648 (Base16, Base32 y Base64), apartado 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4648.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q40",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Al sumar en RV32I los valores de 32 bits 0x7FFFFFFF y 1 con ADD, ¿qué se escribe en el registro destino?",
    "options": [
      "0x00000000",
      "0x80000000",
      "0x7FFFFFFF",
      "0xFFFFFFFF"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se obtendría al sumar uno a 0xFFFFFFFF, no a este operando.",
      "",
      "Esa sería una operación saturada al máximo positivo.",
      "Ese patrón representa menos uno con signo, no el sucesor binario indicado."
    ],
    "explanation": "ADD conserva los 32 bits bajos del resultado y no satura al máximo con signo.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RISC-V International, especificación RV32I v2.1, instrucciones aritméticas enteras",
    "sourceUrl": "https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q41",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "¿Cuál de estos puntos de código queda excluido de las secuencias UTF-8 válidas por pertenecer al intervalo reservado a sustitutos UTF-16?",
    "options": [
      "U+10000",
      "U+E000",
      "U+D800",
      "U+D7FF"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Es un valor escalar suplementario representable mediante cuatro octetos.",
      "El inicio de la zona de uso privado está justo después de los sustitutos.",
      "",
      "Es el punto inmediatamente anterior al intervalo reservado."
    ],
    "explanation": "El intervalo de U+D800 a U+DFFF está reservado a los sustitutos y se excluye de UTF-8.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3629 (UTF-8), apartados 3 y 4",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3629.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T01-Q42",
    "topicId": "B2-T01",
    "blockId": "II",
    "statement": "Una memoria direccionable por bytes tiene 26 líneas binarias de dirección independientes. Si se usan todas las combinaciones, ¿qué capacidad se direcciona?",
    "options": [
      "64 MiB",
      "512 MiB",
      "26 MiB",
      "32 MiB"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Multiplicar la capacidad por ocho confunde los bits con las posiciones de byte.",
      "El número de líneas actúa como exponente, no como cantidad de MiB.",
      "Con esa capacidad bastarían veinticinco líneas."
    ],
    "explanation": "Hay 2²⁶ direcciones de un byte y cada MiB contiene 2²⁰ bytes, de modo que se obtienen 2⁶ MiB.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "IEC 60027-2, prefijos binarios (NIST), mebibyte y gibibyte",
    "sourceUrl": "https://physics.nist.gov/cuu/Units/binary.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q31",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una aplicación de videoconferencia enumera dispositivos mediante la API del navegador. ¿Qué valor de kind identifica una cámara web?",
    "options": [
      "videooutput",
      "audioinput",
      "audiooutput",
      "videoinput"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "La cámara captura vídeo y ese valor no pertenece a la enumeración MediaDeviceKind.",
      "Es el tipo que identifica una entrada de sonido, como el micrófono.",
      "Es la categoría de salida de sonido, como unos altavoces.",
      ""
    ],
    "explanation": "La fuente que entrega vídeo a la aplicación se clasifica como entrada de vídeo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, MediaDeviceKind",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q32",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Se necesitan tres ejemplares idénticos de un trabajo de impresión IPP. ¿Qué atributo se configura con el valor 3?",
    "options": [
      "copies",
      "print-quality",
      "page-ranges",
      "number-up"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Representa el nivel de calidad elegido para la impresión.",
      "Limita qué intervalos de páginas del documento se imprimen.",
      "Determina cuántas páginas lógicas se colocan en cada cara impresa."
    ],
    "explanation": "El atributo copies expresa el número de copias que se solicitan del documento o trabajo.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.2.5",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q33",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "En una sala, el interlocutor oye su propia voz devuelta por los altavoces y el micrófono locales. ¿Qué ajuste de captura trata específicamente ese problema?",
    "options": [
      "autoGainControl",
      "channelCount",
      "echoCancellation",
      "sampleRate"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El ajuste automático de ganancia regula la amplitud del audio de entrada.",
      "La cantidad de canales describe la configuración mono o multicanal.",
      "",
      "La frecuencia de muestreo indica cuántas muestras se toman por segundo."
    ],
    "explanation": "La cancelación de eco intenta retirar de la captura la contribución del sonido reproducido.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, MediaTrackConstraints",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q34",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Se imprime un informe vertical a doble cara para pasar las hojas como un libro encuadernado a la izquierda. ¿Qué valor de sides corresponde?",
    "options": [
      "two-sided-left-edge",
      "two-sided-short-edge",
      "one-sided",
      "two-sided-long-edge"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "IPP define la orientación por borde largo o corto, no con ese nombre.",
      "En un informe vertical es el giro por el borde superior o inferior.",
      "Este modo utiliza una cara de cada hoja.",
      ""
    ],
    "explanation": "Al girar una hoja vertical en torno a su lado largo se mantiene la orientación de lectura del reverso.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.2.8",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q35",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "En IPP, un trabajo está retenido a la espera de que su propietario lo libere. ¿Qué estado corresponde antes de comenzar a procesarlo?",
    "options": [
      "pending",
      "pending-held",
      "completed",
      "processing"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Un trabajo pendiente ordinario ya puede ser candidato a procesarse.",
      "",
      "El estado de terminación no describe una espera previa.",
      "Indica que el trabajo se está procesando activamente."
    ],
    "explanation": "La retención impide que el trabajo se seleccione para el procesamiento hasta que se libere.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.3.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q36",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una captura de 800 × 600 píxeles se almacena como RGB de 8 bits por canal, sin alfa. Antes de comprimir y sin cabeceras ni filtros, ¿cuántos bytes ocupan sus muestras?",
    "options": [
      "11.520.000 bytes",
      "480.000 bytes",
      "1.920.000 bytes",
      "1.440.000 bytes"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es la cifra expresada en bits antes de convertirla en bytes.",
      "Cuenta un único canal de ocho bits por píxel.",
      "Incluye un cuarto canal de ocho bits que se ha excluido.",
      ""
    ],
    "explanation": "Se multiplican 480.000 píxeles por los tres bytes de cada píxel RGB.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, PNG Specification (Third Edition), apartados 6 y 11.2.2, IHDR",
    "sourceUrl": "https://www.w3.org/TR/png-3/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q37",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Una cámara se mantiene a 25 fotogramas por segundo con intervalos regulares. ¿Qué tiempo transcurre entre fotogramas consecutivos?",
    "options": [
      "40 ms",
      "50 ms",
      "25 ms",
      "20 ms"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Un período de 50 milisegundos equivale a 20 fotogramas por segundo.",
      "La frecuencia por segundo no equivale al intervalo en milisegundos.",
      "Ese período correspondería a 50 fotogramas por segundo."
    ],
    "explanation": "Un segundo contiene 1.000 milisegundos y al dividir entre 25 se obtienen 40.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, Media Capture and Streams, propiedades de vídeo, frameRate",
    "sourceUrl": "https://www.w3.org/TR/mediacapture-streams/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q38",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "En una videoconferencia, ¿qué campo de cabecera RTP permite al receptor detectar saltos en la sucesión de paquetes de una misma fuente?",
    "options": [
      "El tipo de carga útil",
      "El indicador de relleno",
      "El número de secuencia",
      "La marca de tiempo"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Permite interpretar el formato transportado por el paquete.",
      "Informa de la existencia de octetos añadidos al final.",
      "",
      "Marca el instante de muestreo y puede repetirse en varios paquetes de una imagen."
    ],
    "explanation": "Su incremento por paquete permite detectar huecos y reconstruir el orden de transmisión.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3550 (RTP y RTCP), apartado 5.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3550.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q39",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Al seleccionar 600 × 1.200 puntos por pulgada en una impresora IPP, ¿qué atributo se está ajustando?",
    "options": [
      "media",
      "printer-resolution",
      "orientation-requested",
      "print-quality"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Selecciona características del soporte, como el tamaño del papel.",
      "",
      "Controla cómo se orienta el contenido en el soporte.",
      "Permite solicitar un nivel de calidad abstracto, no las dos densidades concretas."
    ],
    "explanation": "La resolución expresa la densidad de puntos en las dos direcciones de impresión.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartado 5.2.12",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q40",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Se imprimen 19 páginas lógicas con number-up igual a 2 y dúplex. Se pide un ejemplar y se aprovechan ambas caras sin separadores. ¿Cuántas hojas físicas se consumen?",
    "options": [
      "4 hojas",
      "10 hojas",
      "5 hojas",
      "19 hojas"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Solo admiten dieciséis páginas con la configuración propuesta.",
      "Es el número de caras necesarias antes de agruparlas por parejas.",
      "",
      "Presupone una página por hoja y una sola cara."
    ],
    "explanation": "Caben cuatro páginas por hoja y la quinta aloja las tres últimas páginas.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8011 (Protocolo de impresión IPP/1.1), apartados 5.2.8 y 5.2.9",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8011.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q41",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Un escáner produce una imagen PNG de 2.400 píxeles de ancho. El bloque pHYs indica 12.000 píxeles por metro en horizontal. ¿Qué anchura representa?",
    "options": [
      "50 cm",
      "20 cm",
      "5 cm",
      "2 cm"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Con esa densidad medio metro contendría 6.000 píxeles.",
      "",
      "La división inversa da cinco imágenes por metro, no centímetros de ancho.",
      "Se ha convertido 0,2 m a centímetros con un factor diez en lugar de cien."
    ],
    "explanation": "Dividir los 2.400 píxeles por 12.000 píxeles por metro da 0,2 m, equivalentes a 20 cm.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "W3C, PNG Specification (Third Edition), apartado 11.3.4.3, pHYs",
    "sourceUrl": "https://www.w3.org/TR/png-3/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T02-Q42",
    "topicId": "B2-T02",
    "blockId": "II",
    "statement": "Un receptor de videoconferencia debe comunicar con RTCP la variación del espaciado temporal de llegada de paquetes RTP. ¿Qué campo del informe utiliza?",
    "options": [
      "Interarrival jitter",
      "Last SR",
      "Fraction lost",
      "Delay since last SR"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Recoge parte de la marca temporal del último informe de emisor recibido.",
      "Expresa la fracción de paquetes perdidos en el intervalo del informe.",
      "Mide el tiempo desde la recepción del último informe de emisor."
    ],
    "explanation": "El campo estima estadísticamente la variación de los tiempos relativos de tránsito de los paquetes.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 3550 (RTP y RTCP), apartado 6.4.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc3550.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q31",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "¿Cuál de estos valores se ajusta a la sintaxis de un literal lógico JSON?",
    "options": [
      "verdadero",
      "true",
      "falso",
      "yes"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La palabra española no es un literal booleano de la gramática.",
      "",
      "Los literales de JSON no se traducen al idioma del documento.",
      "Ese término no forma parte del conjunto de literales JSON."
    ],
    "explanation": "Los nombres de los literales lógicos se escriben en minúsculas y sin comillas.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8259 (JSON), apartado 3",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8259.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q32",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Un CSV usa coma como separador. ¿Cómo se representa el campo único cuyo contenido es Madrid, España?",
    "options": [
      "“Madrid, España” con comillas dobles rectas",
      "Madrid y España en dos registros sucesivos",
      "Madrid seguido de un punto y coma y España",
      "Madrid, España sin delimitadores externos"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Se modificarían el contenido y el número de registros.",
      "Cambiar la coma por otro signo altera el valor original.",
      "La coma se interpretaría como separación entre dos campos."
    ],
    "explanation": "Las comillas dobles delimitan el campo y preservan la coma como parte del valor.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4180 (CSV), apartado 2.6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4180.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q33",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "¿Qué indican los dos primeros octetos hexadecimales 1F 8B de un miembro gzip?",
    "options": [
      "El total de documentos comprimidos",
      "La longitud del contenido original",
      "La fecha de modificación del fichero",
      "La firma de identificación del formato"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Los dos octetos no cuentan ficheros ni miembros del flujo.",
      "El tamaño módulo 2³² aparece al final del miembro.",
      "El campo MTIME se sitúa después de los identificadores y las banderas.",
      ""
    ],
    "explanation": "Los campos ID1 e ID2 contienen esos valores fijos para reconocer el formato gzip.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Especificación del formato gzip, RFC 1952, apartado 2.3.1",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc1952.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q34",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En una deque inicialmente vacía se inserta 4 al final, 7 al principio y 9 al final. Se extrae primero por el final y después por el principio. ¿Qué valor queda?",
    "options": [
      "La deque queda vacía",
      "7",
      "9",
      "4"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Tres inserciones y dos extracciones dejan un elemento.",
      "El 7 estaba al principio y sale en la segunda extracción.",
      "El 9 se retira en la primera operación de extracción.",
      ""
    ],
    "explanation": "La secuencia antes de extraer es 7, 4, 9. Salen 9 y 7 por extremos opuestos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, interfaz Deque, operaciones de ambos extremos",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Deque.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q35",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Una PriorityQueue de Java con enteros en orden natural recibe 8, 2, 5 y 2. Tras una llamada a poll, ¿qué devuelve peek?",
    "options": [
      "5",
      "2",
      "8",
      "null"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Ese sería el mínimo tras retirar las dos ocurrencias de 2.",
      "",
      "El orden natural sitúa en cabeza al menor y no al primero insertado.",
      "Después de la extracción aún quedan tres elementos."
    ],
    "explanation": "Se retira una ocurrencia del mínimo y la otra queda en cabeza.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Java SE 21, PriorityQueue, orden natural y operaciones poll y peek",
    "sourceUrl": "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/PriorityQueue.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q36",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En un árbol binario, A es raíz, B y C son sus hijos izquierdo y derecho, y D es hijo izquierdo de B. ¿Qué secuencia da el preorden con izquierda antes de derecha?",
    "options": [
      "A, B, C, D",
      "D, B, A, C",
      "A, B, D, C",
      "D, B, C, A"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Se han recorrido los nodos por niveles.",
      "La secuencia corresponde al recorrido en inorden.",
      "",
      "La raíz al final identifica aquí el recorrido en postorden."
    ],
    "explanation": "El preorden visita la raíz antes del subárbol izquierdo y a continuación el derecho.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, recorrido en preorden",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q37",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "¿Cuál de estas representaciones se admite como número en un texto JSON?",
    "options": [
      "125e",
      "125,0",
      "1.25e2",
      "0125"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Tras el signo de exponente debe aparecer una parte numérica.",
      "La coma separa valores en JSON y no es separador decimal.",
      "",
      "No se permiten ceros iniciales en un entero de varias cifras."
    ],
    "explanation": "Un entero seguido de fracción y exponente decimal cumple la gramática de números.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 8259 (JSON), apartado 6",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc8259.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q38",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Al escribir un campo CSV entre comillas dobles, ¿cómo se representa una comilla doble que forma parte del contenido?",
    "options": [
      "Insertando la entidad de HTML correspondiente",
      "Anteponiendo una barra invertida a la comilla",
      "Cambiándola por una comilla simple",
      "Escribiendo dos comillas dobles consecutivas"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Un lector CSV no tiene por qué decodificar entidades HTML.",
      "Es habitual en otros formatos, pero no es el escape descrito en la RFC 4180.",
      "El lector recuperaría un carácter diferente del original.",
      ""
    ],
    "explanation": "La duplicación escapa la comilla interior y evita que se tome por el cierre del campo.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "RFC 4180 (CSV), apartado 2.7",
    "sourceUrl": "https://www.rfc-editor.org/rfc/rfc4180.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q39",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Una lista ya está ordenada por fecha. Se vuelve a ordenar solo por prioridad con un algoritmo estable. ¿Qué sucede dentro de cada grupo de igual prioridad?",
    "options": [
      "Se conserva el orden anterior por fecha",
      "Se ordena por la longitud del registro",
      "Se invierte el orden anterior por fecha",
      "Se elimina la repetición de prioridades"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La longitud no interviene como criterio adicional en esta ordenación.",
      "La inversión alteraría la posición relativa de los elementos empatados.",
      "Ordenar de forma estable no descarta registros con claves iguales."
    ],
    "explanation": "La estabilidad mantiene el orden relativo de elementos que empatan en la nueva clave.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, ordenación estable",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q40",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En un grafo de dependencias, A precede a C, B precede a C y C precede a D. ¿Qué orden topológico es válido?",
    "options": [
      "A, C, B, D",
      "A, B, D, C",
      "B, A, C, D",
      "B, D, A, C"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La tarea C empieza antes de que se haya satisfecho B.",
      "Aunque A y B están al inicio, el orden entre C y D es incorrecto.",
      "",
      "La tarea D se adelanta a su requisito C."
    ],
    "explanation": "Los dos requisitos de C aparecen antes que C y se deja D para después.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, ordenación topológica",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q41",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "En una tabla circular de siete posiciones numeradas de 0 a 6, la función inicial es el resto de dividir la clave entre 7. Con sondeo lineal ascendente se insertan 6, 13 y 20. ¿Dónde queda 20?",
    "options": [
      "En la posición 6",
      "En la posición 1",
      "En la posición 0",
      "En la posición 2"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La posición inicial sigue ocupada por la primera clave.",
      "",
      "El primer salto circular ya se usó para insertar 13.",
      "Para llegar a 2 se necesitaría que 1 estuviese ocupada."
    ],
    "explanation": "Las tres claves parten de 6. La segunda ocupa 0 al dar la vuelta y la tercera encuentra libre 1.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, búsqueda por direccionamiento abierto y sondeo lineal",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T03-Q42",
    "topicId": "B2-T03",
    "blockId": "II",
    "statement": "Se mezclan dos secuencias ordenadas de 5 y 8 claves distintas comparando las dos primeras pendientes hasta agotar una secuencia. ¿Cuántas comparaciones de claves se hacen como máximo?",
    "options": [
      "12",
      "5",
      "13",
      "8"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Es el mínimo si las cinco claves de la lista corta van primero.",
      "La última clave se copia sin una pareja de comparación.",
      "Las dos listas pueden intercalarse y mantener candidatas más allá de ocho comparaciones."
    ],
    "explanation": "En el peor caso queda una única clave por copiar cuando ya se han seleccionado las otras doce.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST, Dictionary of Algorithms and Data Structures, mezcla de secuencias ordenadas",
    "sourceUrl": "https://xlinux.nist.gov/dads/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q31",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "¿Qué unidad de ejecución de un proceso puede planificar directamente Windows para usar la CPU?",
    "options": [
      "Un descriptor de archivo",
      "Un espacio de direcciones",
      "Un subproceso o hilo",
      "Una biblioteca dinámica"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El descriptor sirve para referirse a un recurso abierto.",
      "Se trata de un recurso de memoria virtual, no de una entidad ejecutable.",
      "",
      "Una DLL contiene código que ejecutarán los hilos del proceso."
    ],
    "explanation": "El planificador asigna tiempo de procesador a hilos que pertenecen a procesos.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, objetos de proceso e hilo en Windows, procesos, subprocesos y fibras",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows/win32/procthread/processes-and-threads",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q32",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Al crear por primera vez una actividad Android, ¿en qué callback se suele realizar su configuración inicial?",
    "options": [
      "onPause()",
      "onDestroy()",
      "onCreate()",
      "onRestart()"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Esta llamada comunica que la actividad abandona el primer plano activo.",
      "Se llama al destruir la instancia, no durante su inicialización.",
      "",
      "Solo entra en juego al volver desde el estado detenido."
    ],
    "explanation": "La primera creación de la instancia inicia el ciclo con onCreate.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Android Developers, ciclo de vida de una actividad, callbacks del ciclo de vida",
    "sourceUrl": "https://developer.android.com/guide/components/activities/activity-lifecycle?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q33",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "En el árbol de directorios convencional de Linux, ¿dónde buscarías la configuración del sistema específica del equipo?",
    "options": [
      "/tmp",
      "/dev",
      "/proc",
      "/etc"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Es el directorio destinado a ficheros temporales.",
      "Agrupa archivos especiales que representan dispositivos.",
      "Expone información de procesos y del núcleo mediante un sistema virtual.",
      ""
    ],
    "explanation": "Contiene archivos de configuración del sistema para la máquina.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, estructura del sistema de archivos, entrada /etc",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/hier.7.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q34",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Tras una llamada POSIX a fork que termina con éxito, ¿qué valor recibe el proceso hijo como resultado de la llamada?",
    "options": [
      "Cero",
      "El PID del padre",
      "Menos uno",
      "El PID del hijo"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La llamada no devuelve al hijo el identificador de su progenitor.",
      "Indica que falló la creación del proceso.",
      "Ese identificador se devuelve como resultado al padre."
    ],
    "explanation": "El valor cero distingue la rama del proceso recién creado.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, fork, valores devueltos",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/fork.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q35",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "¿Qué ocurre con la imagen de un proceso cuando una función POSIX de la familia exec tiene éxito?",
    "options": [
      "Se guarda automáticamente para reanudarla después",
      "Se conserva y se añade un hilo al programa",
      "Se duplica en un proceso hijo independiente",
      "Se reemplaza por la del nuevo programa"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Una llamada exec con éxito no regresa al programa sustituido.",
      "La creación de hilos no sustituye la imagen ejecutable.",
      "Esa creación es propia de fork y no de la carga con exec.",
      ""
    ],
    "explanation": "El programa nuevo se ejecuta en el proceso existente y no se vuelve al código anterior.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, familia exec, descripción",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/exec.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q36",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Una app Android moderna quiere usar la cámara directamente por primera vez y aún carece del permiso peligroso CAMERA. ¿Qué debe hacer además de declararlo en el manifiesto?",
    "options": [
      "Reinstalar la app tras abrir la actividad",
      "Solicitar el permiso durante la ejecución",
      "Registrar el permiso como servicio de red",
      "Activar el modo de depuración del teléfono"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La reinstalación no equivale a una autorización del usuario.",
      "",
      "El permiso de cámara protege el acceso a un dispositivo local.",
      "Depurar no concede permisos peligrosos a una aplicación ordinaria."
    ],
    "explanation": "Los permisos peligrosos requieren autorización de ejecución y se deben comprobar antes de usar el recurso.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Android Developers, permisos en Android, permisos de tiempo de ejecución",
    "sourceUrl": "https://developer.android.com/guide/topics/permissions/overview?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q37",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "¿Qué campo de /proc/PID/status en Linux indica el tamaño del conjunto residente de un proceso?",
    "options": [
      "VmPeak",
      "VmRSS",
      "VmSize",
      "VmSwap"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Registra el máximo alcanzado por el tamaño virtual.",
      "",
      "Describe el tamaño virtual total del proceso.",
      "Indica memoria privada anónima desplazada al área de intercambio."
    ],
    "explanation": "Resume la memoria residente, incluidas las páginas anónimas, de ficheros y compartidas residentes.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, memoria virtual de procesos, campo VmRSS",
    "sourceUrl": "https://man7.org/linux/man-pages/man5/proc_pid_status.5.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q38",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Se quiere guardar un único vídeo de 6 GiB en una unidad con 30 GiB libres. ¿Cuál de estos formatos de Windows impide guardarlo por su límite por archivo?",
    "options": [
      "FAT32",
      "UDF",
      "NTFS",
      "exFAT"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La comparación de límites de Windows permite tamaños superiores en UDF.",
      "El límite de un archivo NTFS supera ampliamente los seis GiB.",
      "El formato exFAT admite archivos individuales de más de cuatro GiB."
    ],
    "explanation": "Su límite por fichero es inferior a 6 GiB aunque el volumen tenga espacio libre.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, comparación de funciones de sistemas de archivos, límites de los sistemas de archivos",
    "sourceUrl": "https://learn.microsoft.com/es-es/windows/win32/fileio/filesystem-functionality-comparison",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q39",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Una actividad Android ha dejado de estar visible al quedar completamente cubierta por otra. ¿Qué callback señala específicamente el paso a detenida?",
    "options": [
      "onResume()",
      "onStart()",
      "onPause()",
      "onStop()"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se utiliza al recuperar el estado activo para la interacción.",
      "Este método acompaña a la entrada en el estado visible.",
      "Una actividad pausada aún puede ser visible, por ejemplo, en multiventana.",
      ""
    ],
    "explanation": "La actividad pasa a detenida cuando deja de ser visible para el usuario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Android Developers, ciclo de vida de una actividad, estado detenido",
    "sourceUrl": "https://developer.android.com/guide/components/activities/activity-lifecycle?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q40",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Se elimina con unlink el último enlace físico a un archivo regular POSIX mientras otro proceso mantiene abierto un descriptor. ¿Qué ocurre con los datos?",
    "options": [
      "Se destruyen al desaparecer el último nombre",
      "El descriptor cambia a otro archivo del directorio",
      "Siguen accesibles mediante el descriptor abierto",
      "Se crea otro nombre en el directorio temporal"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La cuenta de enlaces no es el único factor mientras hay descriptores abiertos.",
      "Un descriptor abierto no se reasigna al borrar el nombre.",
      "",
      "La eliminación del enlace no implica un traslado automático."
    ],
    "explanation": "El nombre desaparece y la liberación del contenido se aplaza hasta cerrar las referencias abiertas restantes.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, unlink, descripción de unlink",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/unlink.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q41",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Un proceso tiene un hijo en ejecución sin cambios de estado pendientes. ¿Qué devuelve waitpid al consultarlo con WNOHANG y sin errores?",
    "options": [
      "Cero de forma inmediata",
      "El estado de salida tras esperar al hijo",
      "Menos uno con el error ECHILD",
      "El PID del hijo de forma inmediata"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La opción WNOHANG evita que la llamada espere a la terminación.",
      "Sí existe un hijo que satisface la selección indicada.",
      "Se devuelve el PID cuando hay información de estado que entregar."
    ],
    "explanation": "El valor cero expresa que existe un hijo válido, pero aún no hay estado que comunicar.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "POSIX.1-2024, wait y waitpid, opción WNOHANG",
    "sourceUrl": "https://pubs.opengroup.org/onlinepubs/9799919799/functions/wait.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T04-Q42",
    "topicId": "B2-T04",
    "blockId": "II",
    "statement": "Una aplicación en Linux intenta capturar con sus propios manejadores dos señales. ¿Qué pareja queda fuera de su control porque el núcleo impide capturarlas?",
    "options": [
      "SIGUSR1 y SIGUSR2",
      "SIGKILL y SIGSTOP",
      "SIGHUP y SIGQUIT",
      "SIGTERM y SIGINT"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se reservan para usos que la propia aplicación puede definir.",
      "",
      "Las dos admiten un cambio de disposición mediante manejadores.",
      "Una aplicación puede instalar manejadores para ambas solicitudes de terminación."
    ],
    "explanation": "El núcleo no permite capturar, bloquear ni ignorar esas dos señales.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Linux man-pages, señales, señales estándar",
    "sourceUrl": "https://man7.org/linux/man-pages/man7/signal.7.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q31",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En una colección ordinaria de MongoDB, ¿qué campo actúa como clave primaria de cada documento?",
    "options": [
      "_rev",
      "_key",
      "_index",
      "_id"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Una aplicación puede almacenar revisiones con ese nombre sin convertirlo en la clave.",
      "Puede ser un campo elegido por la aplicación, pero MongoDB no lo reserva para esa función.",
      "Un índice es una estructura de acceso, no el nombre de la clave primaria reservada.",
      ""
    ],
    "explanation": "El campo reservado _id contiene el identificador único del documento de la colección.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "MongoDB Manual, documentos BSON, campo _id",
    "sourceUrl": "https://www.mongodb.com/docs/manual/core/document/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q32",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL, dos equipos quieren usar una tabla llamada expediente en la misma base sin colisión de nombres. ¿Qué elemento permite separar esos espacios de nombres?",
    "options": [
      "Transacciones distintas",
      "Esquemas distintos",
      "Roles de conexión distintos",
      "Índices de tipo distinto"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El ámbito de una transacción no da nombres separados a las tablas persistentes.",
      "",
      "La identidad de conexión regula privilegios pero no basta para duplicar un nombre en el mismo esquema.",
      "El método de acceso no forma parte del nombre de la tabla."
    ],
    "explanation": "Un nombre cualificado incluye el esquema, lo que permite repetir un nombre de tabla en esquemas diferentes.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, esquemas, apartado 5.10",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-schemas.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q33",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Una aplicación usa Redis y quiere que una clave ya creada caduque al pasar 60 segundos. ¿Qué comando asigna ese plazo relativo en segundos?",
    "options": [
      "EXPIRE",
      "PEXPIRE",
      "PERSIST",
      "TTL"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Este comando interpreta el intervalo en milisegundos.",
      "Elimina una expiración previamente fijada.",
      "Consulta el tiempo restante y no establece la caducidad."
    ],
    "explanation": "EXPIRE recibe la clave y la duración relativa en segundos.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Redis, expiración de claves, comando EXPIRE",
    "sourceUrl": "https://redis.io/docs/latest/commands/expire/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q34",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Un panel lee una vista materializada de PostgreSQL. Se modifica la tabla origen y el panel aún muestra el valor anterior. ¿Qué operación actualiza expresamente el contenido almacenado?",
    "options": [
      "CHECKPOINT",
      "REFRESH MATERIALIZED VIEW",
      "REINDEX",
      "ANALYZE"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Fuerza un punto de control de escritura, no una actualización lógica de la vista.",
      "",
      "Reconstruye índices y no ejecuta la consulta que genera la vista.",
      "Recopila estadísticas que sirven al planificador de consultas."
    ],
    "explanation": "La orden vuelve a obtener los datos de la consulta que define la vista materializada.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, vistas materializadas, apartado 39.3",
    "sourceUrl": "https://www.postgresql.org/docs/18/rules-materializedviews.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q35",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Una organización reparte documentos de una colección entre varios servidores de MongoDB según una clave de distribución. ¿Qué técnica utiliza?",
    "options": [
      "Indexación de texto completo",
      "Replicación en un replica set",
      "Fragmentación horizontal o sharding",
      "Proyección de campos en la consulta"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Los índices textuales aceleran búsquedas por contenido lingüístico.",
      "La réplica mantiene distintas copias del mismo conjunto de datos.",
      "",
      "Proyectar reduce los campos devueltos al cliente, no reparte documentos."
    ],
    "explanation": "Cada fragmento gestiona una parte de los datos seleccionada mediante la clave de fragmentación.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "MongoDB Manual, fragmentación, arquitectura de un clúster",
    "sourceUrl": "https://www.mongodb.com/docs/manual/sharding/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q36",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En un replica set de MongoDB, ¿qué función específica tiene un árbitro?",
    "options": [
      "Votar en las elecciones sin almacenar el conjunto de datos",
      "Distribuir documentos entre distintos fragmentos",
      "Atender las escrituras como primario suplente",
      "Atender consultas de lectura sobre su copia local"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "La distribución de fragmentos es una tarea de un clúster fragmentado.",
      "Un árbitro no se convierte en primario ni acepta las escrituras ordinarias.",
      "No conserva una réplica de datos a la que dirigir esas lecturas."
    ],
    "explanation": "Participa en la elección del primario y no mantiene una copia de los datos de usuario.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "MongoDB Manual, replicación, miembros de un replica set",
    "sourceUrl": "https://www.mongodb.com/docs/manual/replication/",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q37",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL, ¿qué método de índice se usa por defecto al crear un índice ordinario sin indicar USING?",
    "options": [
      "BRIN",
      "Hash",
      "GIN",
      "B-tree"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Los resúmenes de rangos de bloques requieren seleccionar este método.",
      "El método hash debe seleccionarse expresamente y se especializa en igualdad.",
      "El índice invertido resulta útil para valores con varios componentes.",
      ""
    ],
    "explanation": "El árbol B es el método predeterminado y admite comparaciones de igualdad y de rango.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, tipos de índices, apartado 11.2.1",
    "sourceUrl": "https://www.postgresql.org/docs/18/indexes-types.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q38",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL una partición por rango abarca desde 100 hasta 200 mediante FROM (100) TO (200). ¿Qué par de claves queda íntegramente dentro de la partición?",
    "options": [
      "99 y 100",
      "100 y 199",
      "199 y 201",
      "101 y 200"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La clave 99 es menor que el inicio del intervalo.",
      "",
      "El segundo valor rebasa incluso el extremo superior.",
      "La clave 200 ya pertenece al límite excluido."
    ],
    "explanation": "El límite inferior se incluye y el superior se excluye.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, particionamiento, apartado 5.12.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-partitioning.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q39",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Se inserta un alta, se establece un punto de salvaguarda y después se inserta una nota. Se revierte hasta ese punto y se confirma. ¿Qué se conserva?",
    "options": [
      "Ni el alta ni la nota",
      "Tanto el alta como la nota",
      "El alta, pero se descarta la nota",
      "La nota, pero se descarta el alta"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "El retorno al punto no cancela toda la transacción.",
      "La segunda inserción quedó anulada antes de confirmar.",
      "",
      "Se ha invertido el orden temporal de los cambios que se deshacen."
    ],
    "explanation": "La reversión parcial deshace lo posterior al punto y la confirmación consolida lo anterior.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, transacciones, apartado 3.4",
    "sourceUrl": "https://www.postgresql.org/docs/18/tutorial-transactions.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q40",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Una transacción PostgreSQL en REPEATABLE READ ya ha leído una fila. Otra transacción la modifica y confirma. Si la primera repite la lectura simple sin escribir, ¿qué observa?",
    "options": [
      "El valor de su primera lectura",
      "El nuevo valor ya confirmado",
      "Una espera hasta que termine la otra lectura",
      "Un error de escritura concurrente"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Esa visibilidad entre sentencias es propia de READ COMMITTED.",
      "La otra transacción ya confirmó y la lectura simple usa una instantánea.",
      "La primera transacción no intenta modificar la fila actualizada."
    ],
    "explanation": "La transacción mantiene su instantánea y no ve una confirmación concurrente posterior a esa primera lectura.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, aislamiento de transacciones, apartado 13.2.2",
    "sourceUrl": "https://www.postgresql.org/docs/18/transaction-iso.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q41",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "En PostgreSQL, una columna admite NULL y tiene una restricción UNIQUE ordinaria. A falta de otras restricciones, ¿qué pasa al insertar dos filas cuyo valor es NULL?",
    "options": [
      "Se combinan las dos filas en una",
      "Se rechaza la primera fila",
      "Se aceptan ambas filas",
      "Se rechaza la segunda fila"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "La unicidad no fusiona automáticamente filas insertadas.",
      "La columna descrita admite el valor nulo.",
      "",
      "Ese efecto requeriría, por ejemplo, especificar NULLS NOT DISTINCT."
    ],
    "explanation": "Por defecto PostgreSQL trata los nulos como distintos al comprobar una restricción de unicidad.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, restricciones de integridad, apartado 5.5.3",
    "sourceUrl": "https://www.postgresql.org/docs/18/ddl-constraints.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T05-Q42",
    "topicId": "B2-T05",
    "blockId": "II",
    "statement": "Una tabla de eventos se almacena casi en orden temporal y tiene miles de millones de filas. ¿Qué índice de PostgreSQL resume intervalos de bloques físicos en vez de guardar una entrada ordinaria por fila?",
    "options": [
      "Hash",
      "B-tree",
      "GIN",
      "BRIN"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Organiza el acceso según valores de dispersión para igualdad.",
      "Mantiene claves ordenadas en un árbol, no los resúmenes de rangos descritos.",
      "Registra elementos componentes y referencias a los valores en que aparecen.",
      ""
    ],
    "explanation": "Los resúmenes por rangos de bloques son compactos y funcionan bien cuando hay correlación con el orden físico.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "PostgreSQL 18, tipos de índices, apartado 11.2.6",
    "sourceUrl": "https://www.postgresql.org/docs/18/indexes-types.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q31",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Para dirigir solicitudes al departamento adecuado se entrena un modelo con textos y el departamento correcto de cada ejemplo. ¿Qué enfoque se aplica?",
    "options": [
      "Aprendizaje por refuerzo",
      "Reducción de dimensionalidad",
      "Agrupamiento no supervisado",
      "Aprendizaje supervisado"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Se aprendería mediante acciones y recompensas en un entorno.",
      "Su objetivo directo es reducir la representación de las variables.",
      "El agrupamiento busca conjuntos por similitud sin usar el departamento correcto como etiqueta.",
      ""
    ],
    "explanation": "Cada texto de entrenamiento tiene asociada la etiqueta que el modelo debe aprender a predecir.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Google, introducción al aprendizaje automático, aprendizaje supervisado",
    "sourceUrl": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q32",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "¿Qué carga corresponde principalmente a un sistema OLTP de una oficina de registro?",
    "options": [
      "Explorar la evolución trimestral por organismo",
      "Consolidar cinco años de entradas por canal",
      "Insertar y confirmar cada asiento al recibirlo",
      "Comparar los totales anuales de cada provincia"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Agrupar por trimestre y organismo responde a una necesidad de análisis.",
      "Se resumen muchos registros históricos para analizarlos.",
      "",
      "La comparación histórica agregada es una consulta analítica."
    ],
    "explanation": "Las operaciones breves que mantienen el estado operativo de la oficina son transacciones en línea.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, procesamiento analítico en línea, cargas transaccionales y analíticas",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/data-guide/relational-data/online-analytical-processing",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q33",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un asistente generativo redacta una respuesta convincente que cita un artículo legal inexistente. ¿Qué riesgo se ha materializado?",
    "options": [
      "Confabulación o alucinación",
      "Desbalance de clases",
      "Pérdida de conectividad",
      "Compresión de parámetros"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Una clase poco representada no se desprende de la invención de una cita.",
      "La respuesta llegó al usuario y el fallo descrito está en su contenido.",
      "Reducir la representación de los parámetros es una técnica de optimización."
    ],
    "explanation": "El sistema presenta como fundada una afirmación falsa, por lo que la cita debe contrastarse con el texto oficial.",
    "difficulty": "easy",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "NIST AI 600-1, perfil de IA generativa, apartado 2.2, confabulación",
    "sourceUrl": "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q34",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Se quiere estimar la duración de un expediente en horas con decimales usando duraciones históricas conocidas. ¿Qué tarea predictiva encaja mejor?",
    "options": [
      "Clasificación binaria",
      "Clasificación multiclase",
      "Regresión",
      "Agrupamiento de expedientes"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Distinguir dos clases no devuelve directamente una duración continua.",
      "Asignaría una categoría entre varias, en vez de estimar directamente las horas.",
      "",
      "Agrupar por similitud no estima por sí mismo la duración etiquetada."
    ],
    "explanation": "El objetivo es una magnitud numérica continua que se aprende de ejemplos con valor conocido.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Google, introducción al aprendizaje automático, clasificación y regresión",
    "sourceUrl": "https://developers.google.com/machine-learning/intro-to-ml/what-is-ml?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q35",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "En un modelo en estrella de atención ciudadana, ¿qué tabla es la de hechos si el grano es una fila por llamada atendida?",
    "options": [
      "Canales con su nombre, descripción y tipo",
      "Llamadas con claves de fecha, oficina y duración en segundos",
      "Oficinas con su código, dirección y provincia",
      "Fechas con su día, trimestre y ejercicio"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "Se trata de información descriptiva para clasificar la atención.",
      "",
      "La tabla describe la dimensión organizativa de los eventos.",
      "Contiene atributos de la dimensión temporal."
    ],
    "explanation": "Cada fila registra un evento medible relacionado con dimensiones mediante claves.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, esquema en estrella en Power BI, tablas de hechos y dimensiones",
    "sourceUrl": "https://learn.microsoft.com/es-es/power-bi/guidance/star-schema",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q36",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "En un cubo OLAP se pasa de los totales por comunidad autónoma al detalle por provincia dentro de cada una. ¿Qué operación se realiza?",
    "options": [
      "Descenso de nivel o drill-down",
      "Selección de un valor o slice",
      "Rotación de ejes o pivot",
      "Agregación o roll-up"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Fijar un miembro de una dimensión no implica desglosar la jerarquía.",
      "Cambia la disposición de los ejes sin implicar descender de nivel.",
      "Esta operación subiría desde las provincias a totales más generales."
    ],
    "explanation": "La consulta baja por la jerarquía geográfica y muestra una granularidad más fina.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, procesamiento analítico en línea, modelos multidimensionales",
    "sourceUrl": "https://learn.microsoft.com/es-es/azure/architecture/data-guide/relational-data/online-analytical-processing",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q37",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un cuadro de mando fija una meta mínima del 90 % de expedientes en plazo. En un mes se resuelven 170 en plazo de 200 expedientes resueltos. ¿Cuál es la desviación respecto de la meta?",
    "options": [
      "15 puntos porcentuales por debajo",
      "5 puntos porcentuales por encima",
      "10 puntos porcentuales por debajo",
      "5 puntos porcentuales por debajo"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "El 15 % es la proporción fuera de plazo, no la distancia al objetivo.",
      "El valor observado es menor que el objetivo fijado.",
      "Diez es el número de expedientes que faltan para alcanzar 180, no la diferencia en puntos.",
      ""
    ],
    "explanation": "La proporción observada es 170/200, es decir, 85 %. Hasta el 90 % faltan cinco puntos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, indicadores clave de rendimiento (KPI) de Power BI, objetivo e indicador",
    "sourceUrl": "https://learn.microsoft.com/es-es/power-bi/visuals/power-bi-visualization-kpi",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q38",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un equipo compara distintas profundidades de un árbol antes de su evaluación final. ¿En qué conjunto debe medir el rendimiento para elegir la profundidad sin gastar el de prueba?",
    "options": [
      "En los mismos datos usados para ajustar cada árbol",
      "En el de validación",
      "En la cola de expedientes sin etiquetar",
      "En el de prueba final"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "La puntuación de entrenamiento favorece los modelos que memorizan ejemplos.",
      "",
      "Sin conocer los resultados reales no se puede medir directamente el acierto supervisado.",
      "Reutilizar la prueba para decidir hiperparámetros sesga la estimación final."
    ],
    "explanation": "Se usa para ajustar decisiones de diseño conservando una muestra aparte para la evaluación final.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Google, conjuntos de entrenamiento, validación y prueba, función del conjunto de validación",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q39",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Un detector marca 80 solicitudes como duplicadas. Tras revisión, 60 sí lo son y otras 15 duplicadas habían quedado sin marcar. ¿Cuál es su precisión positiva?",
    "options": [
      "75 %",
      "20 %",
      "80 %",
      "25 %"
    ],
    "correctIndex": 0,
    "optionNotes": [
      "",
      "Es la proporción de duplicados reales que el sistema omitió.",
      "Es la sensibilidad obtenida al dividir 60 entre los 75 duplicados reales.",
      "Es la fracción de avisos incorrectos entre los 80 generados."
    ],
    "explanation": "La precisión divide los 60 verdaderos positivos entre los 80 avisos emitidos.",
    "difficulty": "medium",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, precisión",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q40",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "De 50 incidencias críticas reales, un modelo identifica 45. Además clasifica como críticas 15 incidencias ordinarias. ¿Cuál es su sensibilidad para la clase crítica?",
    "options": [
      "75 %",
      "10 %",
      "25 %",
      "90 %"
    ],
    "correctIndex": 3,
    "optionNotes": [
      "Dividir 45 entre los 60 avisos estima la precisión positiva.",
      "Es la tasa de críticos que quedaron sin detectar.",
      "Describe la fracción de avisos emitidos que son falsas alarmas.",
      ""
    ],
    "explanation": "La sensibilidad se calcula sobre las críticas reales y vale 45 dividido entre 50.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Google, curso de aprendizaje automático, métricas de clasificación, sensibilidad y falsos negativos",
    "sourceUrl": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall?hl=es-419",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q41",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "Antes de separar entrenamiento y prueba se calculó la media global para imputar ausencias. ¿Qué cambio evita que los datos de prueba influyan en esa transformación?",
    "options": [
      "Calcular la media global después de ordenar las filas al azar",
      "Ajustar el imputador en entrenamiento y aplicarlo a ambos conjuntos",
      "Calcular las medias con la muestra de prueba y aplicarlas al entrenamiento",
      "Duplicar la muestra de prueba antes de calcular la media global"
    ],
    "correctIndex": 1,
    "optionNotes": [
      "El orden de las filas no elimina la información compartida.",
      "",
      "La transformación seguiría aprendiendo de datos reservados para evaluar.",
      "Aumentaría la influencia del conjunto que debe permanecer aislado."
    ],
    "explanation": "Los parámetros del preprocesado se aprenden con entrenamiento y se reutilizan sin reajuste en prueba.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Scikit-learn, prácticas recomendadas y prevención de fugas de datos, apartado de fuga de datos",
    "sourceUrl": "https://scikit-learn.org/stable/common_pitfalls.html",
    "reviewedOn": "2026-12-29",
    "active": true
  },
  {
    "id": "B2-T06-Q42",
    "topicId": "B2-T06",
    "blockId": "II",
    "statement": "En un informe Power BI se evalúa la expresión DAX DIVIDE(15, 0) sin tercer argumento. ¿Qué resultado devuelve?",
    "options": [
      "El valor numérico cero",
      "Un error de división por cero",
      "Un valor en blanco, BLANK()",
      "El numerador original, 15"
    ],
    "correctIndex": 2,
    "optionNotes": [
      "Habría que especificar cero como resultado alternativo para obtenerlo.",
      "La función contempla el caso y devuelve el resultado alternativo previsto.",
      "",
      "El numerador no se devuelve como sustituto del cociente."
    ],
    "explanation": "DIVIDE utiliza BLANK() como resultado predeterminado si el denominador es cero.",
    "difficulty": "hard",
    "source": "generated",
    "sourceLabel": "Práctica 2026 · Banco propio no oficial",
    "legalReference": "Microsoft Learn, función DIVIDE de DAX, sintaxis y resultado alternativo",
    "sourceUrl": "https://learn.microsoft.com/es-es/dax/divide-function-dax",
    "reviewedOn": "2026-12-29",
    "active": true
  }
]
