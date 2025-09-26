// let nombre = prompt("Ingrese un nombre: ")
// let persona = {
//     nombre: nombre,
//     edad: 34,
//     profesion: "Desarrollador",
//     salario: 1400000,
//     trabajar: function () {
//         console.log("Estoy trabajando...")
//     },
//     pasatiempos: ["Escuchar musica", "Comprar Zapatos", "Viajar cada mes"],
//     tieneEmpleo: true,
//     ubicacion: {
//         latitud: 132423423452345,
//         longitud: 3412341234123412,
//         direccion: {
//             pais: "Colombia",
//             descripcion: {
//                 calle: 10,
//                 carrera: 10
//             }
//         }
//     }
// }
// console.log(persona)
// console.log(persona.ubicacion.direccion.pais)
// console.log(persona.pasatiempos[2])
// persona.trabajar()

// function validarMayoriaEdad() {
//     if (persona.edad >= 18) {
//         console.log("La persona es mayor de edad");
//     }
// }
// validarMayoriaEdad()


// let marca = prompt("Ingrese la marca del celular...")
// let memoria = prompt("Ingrese el almacenamiento...")
// let camara = prompt("Ingrese la resolución de la camara principal...")


// let celular = {
//     marca: marca,
//     memoria: memoria,
//     camara: camara
// }

// console.log(celular)
let estudiantes = []
function registrarEstudiante() { //funcion regular declarativa
    let nombre = prompt("Ingrese el nombre del estudiante: ")
    let documento = prompt("Ingrese el documento del estudiante: ")
    let nota = prompt("Ingrese la nota del estudiante: ")
    let estudiante = { nombre, documento, nota }
    estudiantes.push(estudiante)
}
let BuscarEstudiante = () => { // funcion flecha
    
}
function filtrarEstudiantesGanaron() { 
}
function filtrarEstudiantesConPlanMejoramieto() { 
}
function filtrarEstudiantesPerdieron() { 
}

let repetir = true
while (repetir){
    let opcion = prompt("Seleccione: \n 1. Registrar Estudiante \n 2. Buscar Estudiante \n 3. Filtrar Estudiantes que ganaron \n 4. Filtrar Estudiantes con plan de mejoramiento \n 5. Filtrar Estudiantes que perdieron \n 6. Salir")
    switch (opcion) {
        case "1":
            registrarEstudiante()
            break
        case "2":
            BuscarEstudiante()
            break
        case "3":
            filtrarEstudiantesGanaron()
            break
        case "4":
            filtrarEstudiantesConPlanMejoramieto()
            break
        case "5":
            filtrarEstudiantesPerdieron()
            break
        case "6":
            repetir = false
            break
        default:
           
    }
} 