# Día 1 · v0.1: casos borde y comparación

La implementación PSeInt usa `datos[i]` para guardar el valor y `siguiente[i]`
para guardar el índice del próximo nodo. El índice `0` representa `null`;
`cabeza` y `cola` guardan índices, no referencias a objetos.

## Casos borde verificados

La suite `pruebas/semana1Prueba.js` ejecuta y valida:

| Caso | Operación | Resultado esperado |
|---|---|---|
| Lista vacía | Recorrer, buscar y eliminar | Recorrido vacío; búsqueda/eliminación sin resultado; cabeza y cola nulas |
| Un nodo | Insertar al inicio/final y eliminarlo | Cabeza = cola; al eliminar, ambas vuelven a null y tamaño a cero |
| Inicio | Insertar al inicio y eliminar cabeza | Orden y referencia de cabeza correctos |
| Final | Insertar al final y eliminar cola | Cola actualizada y `cola.siguiente = null` |
| Nodo intermedio | Insertar/eliminar en el medio | Enlaces vecinos conservan el orden |
| Elemento inexistente | Buscar/eliminar | No modifica la lista |
| Recorrido | Recorrer y convertir a arreglo | Se conserva el orden enlazado |

## Tabla ListaEnlazada vs. arreglo

| Operación | Lista enlazada con cabeza/cola | Arreglo | Motivo |
|---|---:|---:|---|
| Insertar al inicio | O(1) | O(n) | El arreglo debe desplazar elementos |
| Insertar al final | O(1) con cola | O(1) amortizado | Ambos agregan al final en tiempo constante amortizado |
| Acceso por índice | O(n) | O(1) | La lista recorre desde la cabeza |
| Búsqueda sin ordenar | O(n) | O(n) | Ambos pueden revisar todos los elementos |
| Eliminar al inicio | O(1) | O(n) | `shift()` desplaza el resto del arreglo |
| Eliminar al final | O(n) | O(1) amortizado | En lista simple hay que encontrar el nodo anterior a la cola |
| Recorrer todos | O(n) | O(n) | Se visita cada elemento una vez |

## Resultado de pruebas

Ejecutar `node pruebas/semana1Prueba.js`. La versión PSeInt está en
`lista_enlazada_indices.psc`; se diseñó para capacidad de hasta 100 nodos.
