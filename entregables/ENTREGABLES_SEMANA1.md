# Patitas - Algoritmia 2, Semana 1

## Día 1 · v0.1: lista enlazada

- [Lista enlazada PSeInt con arreglos de índices](dia1/lista_enlazada_indices.psc).
- [Pruebas de casos borde y tabla ListaEnlazada vs. arreglo](dia1/casos_borde_y_comparacion.md).
- Prueba automatizada equivalente en JavaScript: `node pruebas/semana1Prueba.js`.

## Día 2 · v0.2: colas y pilas

- La simulación ejecutable está en [`src/simulacion.js`](../src/simulacion.js).
- Cola enlazada de turnos generales y cola de urgencias: `src/Cola.js` y
  `src/Recepcion.js`.
- Deshacer/rehacer mediante pilas: `src/Pila.js` y `src/Editor.js`.
- [Reporte de tiempos de espera](dia2/reporte_tiempos_espera.md).

## Día 3 · v1.0: recursión

- Catálogo recursivo: [`src/catalogo.js`](../src/catalogo.js).
- Operaciones recursivas en la lista: [`src/ListaEnlazada.js`](../src/ListaEnlazada.js).
- [Trazas de pila de llamadas](dia3/trazas_recursivas.md).

## Ejecución y paquete

Desde la raíz del repositorio:

```bash
node pruebas/semana1Prueba.js
node src/simulacion.js
```

El ZIP de entrega es `patitas-motor-semana1.zip` en la raíz.
