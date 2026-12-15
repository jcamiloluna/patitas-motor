const assert = require('node:assert/strict');
const ListaEnlazada = require('../src/ListaEnlazada');
const Cola = require('../src/Cola');
const Recepcion = require('../src/Recepcion');
const RegistroClinico = require('../src/RegistroClinico');
const Editor = require('../src/Editor');
const { catalogo, contarServicios, buscarServicio, sumarPrecios } = require('../src/catalogo');

function assertConsistente(lista, esperado) {
    assert.deepEqual(lista.aArreglo(), esperado);
    assert.equal(lista.obtenerTamanio(), esperado.length);
    assert.equal(lista.estaVacia(), esperado.length === 0);
    assert.equal(lista.cabeza && lista.cabeza.dato, esperado[0] ?? null);
    assert.equal(lista.cola && lista.cola.dato, esperado.at(-1) ?? null);
    assert.equal(lista.cola && lista.cola.siguiente, null);
}

const vacia = new ListaEnlazada();
assertConsistente(vacia, []);
assert.equal(vacia.buscar(() => true), null);
assert.equal(vacia.eliminar(() => true), null);

const lista = new ListaEnlazada();
lista.agregarAlFinal('Luna');
assertConsistente(lista, ['Luna']);
lista.agregarAlInicio('Coco');
lista.agregarAlFinal('Max');
assertConsistente(lista, ['Coco', 'Luna', 'Max']);

const recorrido = [];
lista.recorrer(dato => recorrido.push(dato));
assert.deepEqual(recorrido, ['Coco', 'Luna', 'Max']);
assert.equal(lista.buscar(dato => dato === 'Luna'), 'Luna');
assert.equal(lista.buscar(dato => dato === 'No existe'), null);

lista.insertarDespuesDe(dato => dato === 'Luna', 'Toby');
assertConsistente(lista, ['Coco', 'Luna', 'Toby', 'Max']);
lista.insertarDespuesDe(dato => dato === 'Max', 'Kira');
assertConsistente(lista, ['Coco', 'Luna', 'Toby', 'Max', 'Kira']);

assert.equal(lista.eliminar(dato => dato === 'No existe'), null);
assertConsistente(lista, ['Coco', 'Luna', 'Toby', 'Max', 'Kira']);
assert.equal(lista.eliminar(dato => dato === 'Coco'), 'Coco');
assertConsistente(lista, ['Luna', 'Toby', 'Max', 'Kira']);
assert.equal(lista.eliminar(dato => dato === 'Max'), 'Max');
assertConsistente(lista, ['Luna', 'Toby', 'Kira']);
assert.equal(lista.eliminar(dato => dato === 'Kira'), 'Kira');
assertConsistente(lista, ['Luna', 'Toby']);

const unNodo = new ListaEnlazada();
unNodo.agregarAlFinal('unico');
assert.equal(unNodo.eliminar(dato => dato === 'unico'), 'unico');
assertConsistente(unNodo, []);

const historial = new ListaEnlazada();
historial.agregarAlFinal({ costo: 85000, motivo: 'Vacunación' });
historial.agregarAlFinal({ costo: 40000, motivo: 'Control' });
historial.agregarAlFinal({ costo: 150000, motivo: 'Limpieza' });
assert.equal(historial.tamanioRecursivo(), 3);
assert.equal(historial.costoTotalRecursivo(), 275000);
assert.equal(
    historial.buscarRecursivo(item => item.motivo === 'Control').costo,
    40000
);
assert.equal(historial.buscarRecursivo(item => item.motivo === 'No existe'), null);
assert.equal(new ListaEnlazada().tamanioRecursivo(), 0);
assert.equal(new ListaEnlazada().costoTotalRecursivo(), 0);

const cola = new Cola();
assert.equal(cola.desencolar(), null);
cola.encolar('A');
cola.encolar('B');
assert.equal(cola.desencolar(), 'A');
assert.equal(cola.desencolar(), 'B');
assert.equal(cola.desencolar(), null);
assert.equal(cola.estaVacia(), true);

const recepcion = new Recepcion();
recepcion.registrarLlegada({ mascota: 'General 1', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Urgencia 1', tipo: 'Urgencia' });
recepcion.registrarLlegada({ mascota: 'General 2', tipo: 'General' });
recepcion.registrarLlegada({ mascota: 'Urgencia 2', tipo: 'Urgencia' });
assert.deepEqual(
    [
        recepcion.llamarSiguiente().mascota,
        recepcion.llamarSiguiente().mascota,
        recepcion.llamarSiguiente().mascota,
        recepcion.llamarSiguiente().mascota,
        recepcion.llamarSiguiente()
    ],
    ['Urgencia 1', 'Urgencia 2', 'General 1', 'General 2', null]
);

const registro = new RegistroClinico();
const editor = new Editor(registro);
const visita = { motivo: 'Vacunación', costo: 45000 };
editor.agregar('Luna', visita);
assert.deepEqual(registro.obtenerHistorial('Luna').aArreglo(), [visita]);
assert.equal(editor.deshacer().tipo, 'agregar');
assert.deepEqual(registro.obtenerHistorial('Luna').aArreglo(), []);
assert.equal(editor.rehacer().tipo, 'agregar');
assert.deepEqual(registro.obtenerHistorial('Luna').aArreglo(), [visita]);
assert.equal(editor.rehacer(), null);

assert.equal(contarServicios(catalogo), 10);
assert.equal(contarServicios({ servicios: [], subcategorias: [] }), 0);
assert.equal(contarServicios(catalogo.subcategorias[1]), 3);
assert.equal(buscarServicio(catalogo, 'Consulta general').precio, 60000);
assert.equal(buscarServicio(catalogo, 'No existe'), null);
assert.equal(sumarPrecios(catalogo.subcategorias[1]), 780000);

console.log('Pruebas integrales Semana 1: OK');
