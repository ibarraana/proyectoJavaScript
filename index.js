import usuarios from "./usuarios.js";


// Punto 1

let tabla = document.getElementById("tabla-activos")

function mostrarUsuariosActivos() {   

    for (const usuario of usuarios) {
        if (usuario.activo) {

            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td class="border border-blue-500 px-4 py-2">${usuario.id}</td>
                <td class="border border-blue-500 px-4 py-2">${usuario.nombre}</td>
                <td class="border border-blue-500 px-4 py-2">${usuario.edad}</td>
                <td class="border border-blue-500 px-4 py-2">${usuario.domicilio.calle}, ${usuario.domicilio.descripcion}, 
                ${usuario.domicilio.ciudad}, ${usuario.domicilio.pais} </td>
                <td class="border border-blue-500 px-4 py-2">${usuario.activo}</td>
                <td class="border border-blue-500 px-4 py-2">${usuario.email}</td>
                <td class="border border-blue-500 px-4 py-2">${usuario.telefono}</td>
                <td class="border border-blue-500 px-4 py-2">${usuario.intereses.join(", ")}</td>
            `;
            tabla.appendChild(fila);
        }
    }
}


mostrarUsuariosActivos()

// Punto 2

function nombresCiudades() {
    let ciudadesNombres = []

    for (const usuario of usuarios) {
        ciudadesNombres.push(`${usuario.nombre} - ${usuario.domicilio.ciudad}`)
    }

    return ciudadesNombres
}

let nombreCiudadesElement = document.getElementById("nombre-ciudades")
nombreCiudadesElement.textContent = nombresCiudades().join(" | ")

// Punto 3
function agruparUsuarioCiudad() {
    let agrupados = {}

    for (const usuario of usuarios) {
        const nombreCiudad = usuario.domicilio.ciudad
        const nombreUsuario = usuario.nombre

        if(agrupados[nombreCiudad] === undefined) {
            agrupados[nombreCiudad] = []
        }

        agrupados[nombreCiudad].push(nombreUsuario)
    }

    return agrupados
}

let resultadoAgrupacion = agruparUsuarioCiudad()
let usuarioCiudadElement = document.getElementById("usuario-ciudad")
usuarioCiudadElement.textContent = JSON.stringify(resultadoAgrupacion, null, 2)

// Punto 4
function promedioEdades() {
    let sumatoriaEdad = 0

    for (const usuario of usuarios) {
        sumatoriaEdad += usuario.edad
    }

    return sumatoriaEdad / usuarios.length
}

let promedioEdadesElement = document.getElementById("promedio-edades")
promedioEdadesElement.textContent = promedioEdades()