const formulario = document.getElementById("formulario");
const cuerpoTabla = document.getElementById("cuerpoTabla");
const estado = document.getElementById("estado"); 

let usuarios = [];

function extraerTable(lista){
    cuerpoTabla.innerHTML= "";
    
    for (const usuario of lista){
        const fila = document.createElement("tr"); 

        const celdaNombre = document.createElement("td"); 
        celdaNombre.textContent = String(usuario.nombre).toUpperCase(); 

        const celdaCorreo = document.createElement("td"); 
        celdaCorreo.textContent = String(usuario.correo).toUpperCase(); 

        const celdaRol = document.createElement("td"); 
        celdaRol.textContent = String(usuario.rol).toUpperCase(); 

        fila.append(celdaNombre, celdaCorreo, celdaRol); 
        cuerpoTabla.appendChild(fila); 
    }
}

async function cargarUsuarios(){
    estado.textContent="Cargando..."; 

    try{
        const respuesta = await fetch("usuarios.json"); 

        if (!respuesta.ok){
            throw new Error(`No se pudo cargar el archivo (HTTP ${respuesta.status})`);
        }

        usuarios = await respuesta.json(); 
        estado.textContent = ""; 
        extraerTable(usuarios);
    } catch (error) {
        cuerpoTabla.innerHTML = "";
        estado.textContent = `Error al cargar usuarios: ${error.message}`;
    }
}

formulario.addEventListener("submit", (event) =>{
    event.preventDefault(); 

    const nombre = document.getElementById("INombre").value.trim(); 
    const correo = document.getElementById("ICorreo").value.trim(); 
    const rolSeleccionado = document.querySelector('input[name="Eleccion"]:checked');

    if (!nombre || !correo || !rolSeleccionado){
        return 
    }

    usuarios.push({
        nombre, 
        correo,
        rol: rolSeleccionado.value
    }); 

    extraerTable(usuarios); 
    formulario.reset();
    
}); 

cargarUsuarios(); 

