# Día 2 · v0.2: recepción y tiempos de espera

La simulación ejecutable es `src/simulacion.js`. La recepción tiene dos colas
FIFO enlazadas: una para urgencias y otra para turnos generales. Cuando el
consultorio queda libre, `Recepcion.llamarSiguiente()` atiende primero una
urgencia pendiente; si no hay, toma el turno general más antiguo.

El tiempo de espera se calcula como `minuto de atención - minuto de llegada`.
La atención dura 20 minutos en esta simulación fija.

## Resultado de la simulación

| Mascota | Tipo | Llegada | Inicio atención | Espera |
|---|---|---:|---:|---:|
| Toby | General | 8:00 | 8:00 | 0 min |
| Luna | Urgencia | 8:10 | 8:20 | 10 min |
| Kira | Urgencia | 8:25 | 8:40 | 15 min |
| Rocky | Urgencia | 9:00 | 9:00 | 0 min |
| Max | General | 8:05 | 9:20 | 75 min |
| Simón | General | 8:20 | 9:40 | 80 min |
| Nala | General | 8:40 | 10:00 | 80 min |

| Tipo de turno | Turnos atendidos | Espera promedio |
|---|---:|---:|
| Urgencia | 3 | 8,33 min |
| General | 4 | 58,75 min |

La atención es no-preemptiva: una urgencia recién llegada no interrumpe una
consulta que ya empezó. Las urgencias sí pasan antes que los turnos generales
cuando el consultorio vuelve a quedar libre.

## Deshacer y rehacer

La simulación reproduce un error de digitación al registrar a Nala en el
historial de Toby, lo deshace, agrega la atención al historial correcto y
ejecuta deshacer/rehacer sobre esa operación correcta. Las pilas LIFO de
`src/Editor.js` permiten recuperar y repetir cambios.

Para reproducir el reporte: `node src/simulacion.js`.
