# Plaza TAI

Entrenador gratuito para el ingreso libre en el Cuerpo de Técnicos Auxiliares de Informática de la Administración del Estado. Aplicación React con TypeScript y Vite. El navegador guarda el progreso localmente.

La edición de 2026 sigue el [anexo V de la resolución de 24 de noviembre de 2026](https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24839). Las preguntas y los escenarios son material propio de práctica. Cada pregunta incluye su fuente, la respuesta razonada y una explicación de cada alternativa incorrecta.

## Uso local

La versión probada es Node.js 24 con npm. Algunos scripts importan TypeScript directamente desde Node. Desde la raíz del proyecto, ejecuta

```sh
npm ci
npm run dev
```

Para ver también las guías de estudio, compila y abre la versión estática.

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4279 --strictPort
```

En [la vista local](http://127.0.0.1:4279/) puedes entrar al [tema de IA](http://127.0.0.1:4279/?tema=B2-T06), al [simulacro de desarrollo](http://127.0.0.1:4279/?supuesto=III) o al [de sistemas](http://127.0.0.1:4279/?supuesto=IV).

## Banco y simulacro

- El programa y los documentos de ambos supuestos están en [src/data/syllabus.ts](src/data/syllabus.ts).
- [active.ts](src/data/questions/active.ts) reúne la teoría por bloques y tandas. Cada tanda aporta 12 preguntas en cada uno de los 34 temas, tres fáciles, seis medias y tres difíciles. Cada letra es correcta tres veces por tanda y tema. Se conservan los ID y el orden de opciones ya publicados.
- [supuestos2026.ts](src/data/questions/supuestos2026.ts) contiene 25 preguntas de desarrollo y 25 de sistemas, vinculadas a los documentos de cada escenario. Los enunciados con datos ficticios se resuelven con esos documentos.
- [archive.ts](src/data/questions/archive.ts) permite volver a abrir sesiones y revisar errores del banco anterior. Mantén estables los identificadores y el orden de las respuestas para conservar el historial.
- Cada simulacro dura 120 minutos. Incluye 80 preguntas de los 34 temas y 20 de la opción escogida, II + III o II + IV. Se apartan cinco reservas por parte. La interfaz presenta y puntúa 100 preguntas. El reparto entre bloques es una decisión didáctica.
- La puntuación directa se calcula como aciertos menos errores divididos entre tres. Los blancos valen cero. El baremo y las puntuaciones de corte dependen de la Comisión Permanente de Selección. La conversión a 50 puntos por parte en la aplicación es orientativa.

## Comprobar los cambios

```sh
npm run lint
npm test
npm run build
npm run a11y -- --completa
```

Para incluir las pruebas opcionales del banco, activa `AUDIT=1` al ejecutar los tests. En PowerShell puedes usar `$env:AUDIT='1'` antes de `npm test`. La revisión de accesibilidad usa la carpeta `dist` y arranca su propio servidor. Tanto esta revisión como la comprobación de navegación requieren Chrome, Edge o Chromium. Si fuera necesario indica la ruta del ejecutable en `CHROME_PATH`.

Con la vista local en marcha, ejecuta en otra terminal

```sh
npm run smoke -- http://127.0.0.1:4279
```

Al omitir la URL, el comando de navegación comprueba la web pública.

## Exportar el banco

```sh
npm run export:banco
npm run check:cuaderno
```

En `revision/` se generan dos archivos JSON y un cuaderno HTML autónomo. Ábrelo en el navegador para filtrar, responder o imprimir la selección con o sin soluciones. Las referencias externas requieren conexión. La comprobación compara los datos exportados con la aplicación, pulsa las cuatro respuestas de cada pregunta y simula la preparación de la impresión.

## Páginas públicas y SEO

`npm run build` genera `dist/`, crea las guías y ejecuta `npm run check:seo`. Esta última comprobación recorre los enlaces, las URL canónicas, el sitemap, los metadatos, las fuentes y los tests breves sobre el resultado compilado.

- Edita las páginas manuales en [public/](public/) y el contenido de las guías en [scripts/](scripts/). El generador usa `seo-content.mjs`, `seo-topics.mjs`, `seo-topic-notes.mjs` y `seo-readings.mjs`.
- El banco aporta cuatro preguntas a cada página de tema y cinco a cada página de supuesto. Los enlaces a los tests de la aplicación conservan la selección de tema o caso.
- Configura `SITE_URL` con la dirección pública canónica antes de compilar. El valor predeterminado es `https://www.oposiciones-tai.app/`. Consulta [.env.example](.env.example).
- Las fechas de revisión proceden del historial y del banco. En un clon sin historial completo, conserva las fechas documentadas en `scripts/generate-seo.mjs` y actualízalas cuando revises los textos. Al publicar, sirve el contenido completo de `dist/` bajo la ruta configurada y comprueba `robots.txt` y `sitemap.xml`.

### Medición opcional

La práctica funciona sin medición. La elección se guarda durante 180 días y se cambia en Ajustes o Cookies. Las guías y el entrenador solo envían eventos a su propio dominio con permiso. Las pruebas automatizadas y las visitas con `?interno=1` quedan fuera. Las vistas cuentan cargas visibles de las 43 guías. El recuento de práctica considera la primera respuesta válida, incluidos los fallos.

El servidor usa credenciales temporales de producción y Firestore con acceso directo denegado. No debe copiarse una clave privada en el código público. El informe está disponible para el responsable autenticado con Google Cloud CLI mediante `npm run metricas` o `npm run metricas -- --json`. El comando `npm run metricas -- --cerrar` ejecuta la misma limpieza que el primer evento del día. Elimina las marcas al superar 35 fechas de Madrid, conserva resúmenes y cierra las dos semanas completas y los 30 días anteriores. Si no hubo tráfico, el mantenimiento se reanuda con el servicio.

Los invitados se estiman por navegador y solo se mide a quien acepta. La participación por guía corresponde a respuestas en esa página. El retorno por guía indica cuántos de esos participantes vuelven a practicar en cualquier parte la semana siguiente. No sumar participantes de varias guías para obtener el total único. Contrastar las búsquedas orgánicas por separado en Search Console. Probar con `npm run test:servidor` sin escribir en producción.

### Publicidad en las guías

Con `VITE_ADSENSE_CLIENT` se identifica al editor mediante la metaetiqueta de verificación de la portada. El entrenador permanece libre de scripts de AdSense. La biblioteca para publicidad y consentimiento solo se carga al habilitar los banners en las guías. Mantén desactivados los anuncios automáticos del dominio.

Los banners quedan desactivados por defecto. Solo tras comprobar la aprobación de Google, el uso comercial del alojamiento y un informe cerrado de 30 días con al menos 25.000 vistas de guías, fija `TAI_STUDY_ADS=approved` y `TAI_STUDY_VIEWS_30D` al total verificado en el entorno de compilación. Vuelve a compilar. Para desactivarlos deja el primer valor en `off` y publica de nuevo. El umbral es una decisión editorial del proyecto.

El bloque de display «Plaza TAI · Guías de estudio · Pie» solo solicita un anuncio en el dominio de producción, al final de cada página de estudio autorizada en `scripts/study-ads.mjs`. No lo insertes en React. Todas las rutas del entrenador comparten el mismo documento, incluidos los simulacros. Al compilar, `scripts/check-seo.mjs` comprueba tanto las páginas de estudio como las exclusiones.
