# DIGITALIA · Wiki formativa de Digitalización aplicada a los sectores productivos (UAX05)

Wiki web (PWA) basada en la plataforma PsicoNova, con el temario de las 8 unidades (UF1–UF8): digitalización IT/OT, tecnologías habilitadoras (THD), transformación digital, nube, THD en la empresa, análisis de datos, inteligencia artificial y aplicaciones de la IA.

## Qué incluye
- **Wiki**: selector de unidades con anillo de progreso, banner de cada UF (porcentaje leído, fichas, minutos, ejercicios, mapas, botón «Continuar»), ruta de fichas con estado, índice lateral por unidades y 8 unidades con 42 fichas con esquemas, tablas, cajas de CLAVE DE EXAMEN, TRUCO y OJO, definiciones al pulsar términos.
- **Práctica y simulacros**: 52 ejercicios (40 test de los mini-tests + 12 preguntas de desarrollo) con 3 pistas, respuesta y explicación. Relación de conceptos generada de las tablas.
- **Mapas de concepto** radiales e interactivos: concepto central, ramas de colores con iconos, panel de detalle al tocar un concepto y modo memoria (tapa los textos para repasar).
- **Glosario** de 39 términos, **herramientas** de estudio (tarjetas, Pomodoro, apuntes), **planificador** adaptativo, tutor **Digitalia** y opciones de accesibilidad.
- **Sesiones**: calendario de examen, radar de preguntas de desarrollo y chuleta final.

## Animaciones
El tema incluye barra de progreso de lectura, fondos animados en la portada, tarjetas con inclinación 3D y foco de luz, entrada escalonada de elementos, brillo en botones, barras de progreso animadas y transición suave entre modo claro y oscuro. Todo se desactiva con «reducir movimiento» (sistema o panel de accesibilidad).

Capa temática digital: lluvia de bits en la portada, paquetes de datos que viajan por el circuito IT/OT, cursor parpadeante, barrido de escáner al cambiar de página y un motivo animado propio por unidad en el banner de la wiki (engranajes, red de nodos, ciudad, nubes, escudo, gráficas, red neuronal y órbitas de IA).

## Cómo abrirla
Abre `index.html` en el navegador, o usa `iniciar-windows.bat`, `iniciar-linux.sh`, `iniciar-mac.command` o `iniciar-android-termux.sh` (servidor local en `http://localhost:8080`). El proyecto Android está en `android/`.

## Regenerar
1. `python3 fuente/convertir_guia.py fuente`, luego `cd fuente && python3 gen_mapas.py` (lee la guía en Word y crea `data.json` e `intro.json`; ajusta la ruta `SRC` del script).
2. `cd fuente && python3 build.py ../index.html`.

## Notas
- El contenido procede de la *Guía visual de estudio y examen* (docx). Los PDF de la asignatura se usaron para el peso de cada unidad en el planificador (páginas de cada manual).
- Los **40 mapas de concepto** (uno por ficha y una visión general por unidad) se generan desde las fichas con `fuente/gen_mapas.py` (motor visual en `fuente/mapa_engine.js` y `fuente/mapa.css`). El soporte Oracle/APEX de PsicoNova no se ha trasladado.
- Fechas de examen y criterios, tal y como figuran en la guía: confírmalos en el campus.
