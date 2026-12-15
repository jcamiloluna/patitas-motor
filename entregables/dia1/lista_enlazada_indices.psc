Proceso ListaEnlazadaConIndices
    Definir datos Como Cadena
    Definir siguiente Como Entero
    Definir cabeza, cola, proximo, nuevo, actual, anterior Como Entero
    Definir encontrado, eliminado Como Logico
    Definir buscado Como Cadena

    Dimension datos[100]
    Dimension siguiente[100]

    // El indice 0 representa null. Los nodos ocupan posiciones de 1 a 100.
    cabeza <- 0
    cola <- 0
    proximo <- 1

    Escribir "Caso: lista vacia"
    Si cabeza = 0 Entonces
        Escribir "Lista vacia; cabeza = 0; cola = 0"
    FinSi

    AgregarFinal(datos, siguiente, cabeza, cola, proximo, "Luna")
    AgregarFinal(datos, siguiente, cabeza, cola, proximo, "Max")
    AgregarInicio(datos, siguiente, cabeza, cola, proximo, "Coco")
    InsertarDespues(datos, siguiente, cabeza, cola, proximo, "Max", "Toby")

    Escribir "Recorrido esperado: Coco, Luna, Max, Toby"
    Recorrer(datos, siguiente, cabeza)

    buscado <- "Toby"
    encontrado <- Falso
    actual <- cabeza
    Mientras actual <> 0 Y encontrado = Falso Hacer
        Si datos[actual] = buscado Entonces
            encontrado <- Verdadero
        Sino
            actual <- siguiente[actual]
        FinSi
    FinMientras
    Si encontrado Entonces
        Escribir "Busqueda: ", buscado, " encontrado en indice ", actual
    Sino
        Escribir "Busqueda: ", buscado, " no encontrado"
    FinSi

    Escribir "Eliminar nodo intermedio (Luna):"
    EliminarDato(datos, siguiente, cabeza, cola, "Luna", eliminado)
    Recorrer(datos, siguiente, cabeza)

    Escribir "Eliminar cabeza (Coco):"
    EliminarDato(datos, siguiente, cabeza, cola, "Coco", eliminado)
    Recorrer(datos, siguiente, cabeza)

    Escribir "Eliminar final (Toby):"
    EliminarDato(datos, siguiente, cabeza, cola, "Toby", eliminado)
    Recorrer(datos, siguiente, cabeza)

    Escribir "Eliminar el unico nodo (Max):"
    EliminarDato(datos, siguiente, cabeza, cola, "Max", eliminado)
    Si cabeza = 0 Y cola = 0 Entonces
        Escribir "Lista vacia; cabeza = 0; cola = 0"
    FinSi

    Escribir "Eliminar en lista vacia:"
    EliminarDato(datos, siguiente, cabeza, cola, "No existe", eliminado)
    Si eliminado = Falso Entonces
        Escribir "No se elimino ningun nodo"
    FinSi

FinProceso

SubProceso AgregarFinal(datos Por Referencia, siguiente Por Referencia, cabeza Por Referencia, cola Por Referencia, proximo Por Referencia, valor)
    Definir nuevo Como Entero
    Si proximo <= 100 Entonces
        nuevo <- proximo
        proximo <- proximo + 1
        datos[nuevo] <- valor
        siguiente[nuevo] <- 0
        Si cabeza = 0 Entonces
            cabeza <- nuevo
            cola <- nuevo
        Sino
            siguiente[cola] <- nuevo
            cola <- nuevo
        FinSi
    FinSi
FinSubProceso

SubProceso AgregarInicio(datos Por Referencia, siguiente Por Referencia, cabeza Por Referencia, cola Por Referencia, proximo Por Referencia, valor)
    Definir nuevo Como Entero
    Si proximo <= 100 Entonces
        nuevo <- proximo
        proximo <- proximo + 1
        datos[nuevo] <- valor
        siguiente[nuevo] <- cabeza
        cabeza <- nuevo
        Si cola = 0 Entonces
            cola <- nuevo
        FinSi
    FinSi
FinSubProceso

SubProceso InsertarDespues(datos Por Referencia, siguiente Por Referencia, cabeza Por Referencia, cola Por Referencia, proximo Por Referencia, clave, valor)
    Definir actual, nuevo Como Entero
    actual <- cabeza
    Mientras actual <> 0 Y datos[actual] <> clave Hacer
        actual <- siguiente[actual]
    FinMientras

    Si actual <> 0 Y proximo <= 100 Entonces
        nuevo <- proximo
        proximo <- proximo + 1
        datos[nuevo] <- valor
        siguiente[nuevo] <- siguiente[actual]
        siguiente[actual] <- nuevo
        Si actual = cola Entonces
            cola <- nuevo
        FinSi
    FinSi
FinSubProceso

SubProceso EliminarDato(datos, siguiente Por Referencia, cabeza Por Referencia, cola Por Referencia, buscado, eliminado Por Referencia)
    Definir actual, anterior Como Entero
    eliminado <- Falso
    actual <- cabeza
    anterior <- 0

    Mientras actual <> 0 Y datos[actual] <> buscado Hacer
        anterior <- actual
        actual <- siguiente[actual]
    FinMientras

    Si actual <> 0 Entonces
        eliminado <- Verdadero
        Si anterior = 0 Entonces
            cabeza <- siguiente[actual]
        Sino
            siguiente[anterior] <- siguiente[actual]
        FinSi

        Si actual = cola Entonces
            cola <- anterior
        FinSi
        Si cabeza = 0 Entonces
            cola <- 0
        FinSi
    FinSi
FinSubProceso

SubProceso Recorrer(datos, siguiente, cabeza)
    Definir actual Como Entero
    actual <- cabeza
    Mientras actual <> 0 Hacer
        Escribir Sin Saltar datos[actual]
        actual <- siguiente[actual]
        Si actual <> 0 Entonces
            Escribir Sin Saltar ", "
        FinSi
    FinMientras
    Escribir ""
FinSubProceso
