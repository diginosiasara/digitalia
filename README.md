# DIGITALIA · Wiki formativa de Digitalización aplicada a los sectores productivos (UAX05)

Wiki web (PWA) basada en la plataforma PsicoNova, con el temario de las 8 unidades (UF1–UF8): digitalización IT/OT, tecnologías habilitadoras (THD), transformación digital, nube, THD en la empresa, análisis de datos, inteligencia artificial y aplicaciones de la IA.

## Qué incluye
- **Wiki**: selector de unidades con anillo de progreso, banner de cada UF (porcentaje leído, fichas, minutos, ejercicios, mapas, botón «Continuar»), ruta de fichas con estado, índice lateral por unidades y 8 unidades con 42 fichas con esquemas, tablas, cajas de CLAVE DE EXAMEN, TRUCO y OJO, definiciones al pulsar términos.
- **Práctica y simulacros**: 52 ejercicios (40 test de los mini-tests + 12 preguntas de desarrollo) con 3 pistas, respuesta y explicación. Relación de conceptos generada de las tablas.
- **Mapas de concepto** radiales e interactivos: concepto central, ramas de colores con iconos, panel de detalle al tocar un concepto y modo memoria (tapa los textos para repasar).
- **Glosario** de 39 términos, **herramientas** de estudio (tarjetas, Pomodoro, apuntes), **planificador** adaptativo, tutor **Digitalia** y opciones de accesibilidad.
- **Sesiones**: calendario de examen, radar de preguntas de desarrollo y chuleta final.

## Novedades v6
- **Panel de progreso** (Estudio → Progreso): progreso global, radar por unidad, tarjetas por UF (lectura, práctica, acierto, mapas), siguientes pasos recomendados e historial de simulacros.
- **Simulacro oficial** (Simulacros → «Simulacro oficial»): réplica del examen con 1 h 30 min, 30 preguntas test (60 %) repartidas por unidades y 3 de desarrollo (40 %). Sin pistas ni soluciones hasta entregar, guardado automático para poder retomarlo, autoevaluación del desarrollo con el guion y repaso de fallos con enlace a la ficha.
- **Enlaces al material**: cada ficha apunta a las páginas del manual y de la presentación de la asignatura (carpeta `manuales/`). Se calculan con `fuente/gen_pdfmap.py`, que compara el texto de cada ficha con el de los PDF; son aproximados, así que revisa la página si algo no cuadra.
- Diseño unificado en todas las páginas (banners, filtros, formularios, tarjetas, práctica y simulacros).

## Revisión de contenido (v7)
- Se comprobó que los 545 textos de la guía en Word aparecen en la wiki (0 pérdidas) y que las 42 fichas se muestran sin desbordes, imágenes rotas ni celdas vacías.
- Ejercicios: 40 test con una única respuesta correcta verificada y 12 de desarrollo; cada uno apunta a su ficha de referencia (revisión manual de los casos dudosos).
- Glosario: la ficha de cada término está revisada a mano cuando el texto no lo nombra literalmente. Relaciones ambiguas descartadas (14 quedan).
- Se retiraron textos y páginas heredados de PsicoNova (dudas para el profesor, sesiones pendientes, página técnica Oracle).

## Accesibilidad y usabilidad (v8)
- Contraste AA: los colores de unidad se usan como texto con variantes oscuras/claras según el modo; texto secundario más oscuro; ningún texto por debajo de 12 px.
- Foco visible con doble anillo, enlace «Saltar al contenido», atajos en la wiki (← → cambian de ficha, / busca), botón «Volver arriba», anuncio de página para lectores de pantalla y título de página dinámico.
- Áreas táctiles de 44 px en pantallas táctiles, soporte de «contraste alto» y modo de colores forzados, y todas las animaciones se desactivan con «reducir movimiento».
- «Retoma donde lo dejaste» en la portada (recuerda la última ficha).

## Animaciones
El tema incluye barra de progreso de lectura, fondos animados en la portada, tarjetas con inclinación 3D y foco de luz, entrada escalonada de elementos, brillo en botones, barras de progreso animadas y transición suave entre modo claro y oscuro. Todo se desactiva con «reducir movimiento» (sistema o panel de accesibilidad).

Capa temática digital: lluvia de bits en la portada, paquetes de datos que viajan por el circuito IT/OT, cursor parpadeante, barrido de escáner al cambiar de página y un motivo animado propio por unidad en el banner de la wiki (engranajes, red de nodos, ciudad, nubes, escudo, gráficas, red neuronal y órbitas de IA).

## Cómo abrirla
Abre `index.html` en el navegador (los enlaces a los PDF funcionan si la carpeta `manuales/` está junto a `index.html`), o usa `iniciar-windows.bat`, `iniciar-linux.sh`, `iniciar-mac.command` o `iniciar-android-termux.sh` (servidor local en `http://localhost:8080`). El proyecto Android está en `android/`.

## Regenerar
1. `python3 fuente/convertir_guia.py fuente`, luego `cd fuente && python3 gen_mapas.py` (lee la guía en Word y crea `data.json` e `intro.json`; ajusta la ruta `SRC` del script).
2. `cd fuente && python3 build.py ../index.html`.

## Notas
- El contenido procede de la *Guía visual de estudio y examen* (docx). Los PDF de la asignatura se usaron para el peso de cada unidad en el planificador (páginas de cada manual).
- Los **40 mapas de concepto** (uno por ficha y una visión general por unidad) se generan desde las fichas con `fuente/gen_mapas.py` (motor visual en `fuente/mapa_engine.js` y `fuente/mapa.css`). El soporte Oracle/APEX de PsicoNova no se ha trasladado.
- Fechas de examen y criterios, tal y como figuran en la guía: confírmalos en el campus.
