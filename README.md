# Motor Patitas (`patitas-motor`)

Núcleo algorítmico del sistema de gestión clínica para la veterinaria **Patitas** (Envigado), construido en JavaScript con Node.js implementando estructuras de datos propias desde cero.

## Entrega de Algoritmia 2 - Semana 1

Los entregables organizados por día están en
[`entregables/ENTREGABLES_SEMANA1.md`](entregables/ENTREGABLES_SEMANA1.md):

- **Día 1 · v0.1:** lista enlazada en PSeInt con arreglos de índices, pruebas de
  casos borde y comparación con arreglos.
- **Día 2 · v0.2:** recepción con colas de turnos/urgencias, pilas para
  deshacer/rehacer y reporte de tiempos de espera.
- **Día 3 · v1.0:** catálogo de servicios recursivo, operaciones recursivas
  sobre la lista y trazas de pila.

Prueba integral de la entrega:

```bash
node pruebas/semana1Prueba.js
node src/simulacion.js
```

El archivo `patitas-motor-semana1.zip` contiene el repositorio completo sin el
historial interno de Git.

## Estructuras implementadas (v0.1)

- `src/Nodo.js`: unidad básica con `dato` y referencia `siguiente`.
- `src/ListaEnlazada.js`: lista simplemente enlazada con `cabeza`, `cola` y `tamanio`, inserción `O(1)` al inicio y al final, recorrido, búsqueda, inserción intermedia y eliminación cubriendo casos borde.
- `src/RegistroClinico.js`: administración de historiales clínicos por mascota mediante un `Map` de listas enlazadas.
- `src/reporte.js`: generación del reporte cronológico de atenciones, totales y última vacunación por paciente.

## Laboratorio de ordenamiento

El laboratorio educativo también incluye `src/mergeSort.js`, `src/quickSort.js` y `src/catalogoLibros.js`: comparaciones de algoritmos, dos estrategias de pivote, ranking Top-K y autocompletar por prefijo.

## Ejecución

Desde la carpeta `patitas-motor`:

```bash
node pruebas/nodos.js
node pruebas/lista.js
node src/reporte.js
node pruebas/quickSortPrueba.js
node pruebas/catalogoLibrosPrueba.js
node pruebas/laboratorioOrdenamiento.js
```
