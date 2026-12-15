# Día 3 · v1.0: catálogo y lista recursivos

## Catálogo de servicios

En `src/catalogo.js`, las funciones `contarServicios`, `listarCatalogo`,
`profundidad`, `buscarServicio`, `rutaDeServicio`, `sumarPrecios` y
`serviciosEnRango` descienden por `subcategorias`.

- **Caso base:** una categoría sin subcategorías no genera más llamadas; para
  búsquedas, se retorna `null` cuando se agota una rama.
- **Paso recursivo:** se procesa cada subcategoría y su resultado se combina
  con el trabajo de la categoría actual.

### Traza: contar servicios en "Cirugías"

```text
contarServicios(Cirugías)
├─ servicios propios: 0
├─ contarServicios(Esterilización)
│  ├─ servicios propios: 2 (Gata, Perra)
│  └─ sin subcategorías → retorna 2
├─ contarServicios(Limpieza dental)
│  ├─ servicios propios: 1 (Con anestesia)
│  └─ sin subcategorías → retorna 1
└─ retorna 0 + 2 + 1 = 3
```

### Traza: sumar precios en "Cirugías"

```text
sumarPrecios(Cirugías)
├─ sumarPrecios(Esterilización) = 280000 + 350000 = 630000
├─ sumarPrecios(Limpieza dental) = 150000
└─ retorna 630000 + 150000 = 780000
```

## Operaciones recursivas sobre la lista enlazada

En `src/ListaEnlazada.js` hay caso base `nodo === null` para `_contarNodos`,
`_sumarCostos`, `_buscarNodo` e `_imprimirAlReves`. La llamada recursiva avanza
al nodo siguiente, por lo que la recursión termina al llegar al final.

### Traza: sumar costos de tres atenciones

Lista: `[Vacunación: 85000] -> [Control: 40000] -> [Limpieza: 150000] -> null`.

```text
_sumarCostos(Vacunación)
└─ 85000 + _sumarCostos(Control)
   └─ 40000 + _sumarCostos(Limpieza)
      └─ 150000 + _sumarCostos(null)
         └─ caso base: retorna 0
      └─ retorna 150000
   └─ retorna 190000
└─ retorna 275000
```

### Traza: búsqueda recursiva de "Control"

```text
_buscarNodo(Vacunación)
└─ no coincide; llama _buscarNodo(Control)
   └─ coincide; retorna el dato Control
```

Si la lista está vacía o el elemento no existe, la recursión llega a
`_buscarNodo(null)` y retorna `null`.

`pruebas/semana1Prueba.js` prueba lista vacía, resultado presente/ausente,
conteo, suma y los casos base del catálogo. Las operaciones recursivas usan
O(n) de pila para una lista/categoría de profundidad n.
