// Declaración de la interfaz
interface Usuario {
  nombre: string;
  correo: string;
  rol: string;
}

// Declaración de constantes y variables
const formulario = document.getElementById("formulario") as HTMLFormElement | null;
const cuerpoTabla = document.getElementById("cuerpoTabla") as HTMLTableSectionElement | null;
const estado = document.getElementById("estado") as HTMLElement | null;

// Estado en memoria
let usuarios: Usuario[] = [];

// Creación de una fila por cada usuario en el DOM
function extraerTabla(lista: Usuario[]): void {
  if (!cuerpoTabla) {
    return;
  }

  cuerpoTabla.innerHTML = "";

  for (const usuario of lista) {
    const fila = document.createElement("tr");

    const celdaNombre = document.createElement("td");
    celdaNombre.textContent = usuario.nombre.toUpperCase();

    const celdaCorreo = document.createElement("td");
    celdaCorreo.textContent = usuario.correo.toLowerCase();

    const celdaRol = document.createElement("td");
    celdaRol.textContent = usuario.rol.toUpperCase();

    fila.append(celdaNombre, celdaCorreo, celdaRol);
    cuerpoTabla.appendChild(fila);
  }
}

async function cargarUsuarios(): Promise<void> {
  if (estado) {
    estado.textContent = "Cargando...";
  }

  try {
    const respuesta = await fetch("usuarios.json");

    if (!respuesta.ok) {
      throw new Error(`No se pudo cargar el archivo (HTTP ${respuesta.status})`);
    }

    usuarios = (await respuesta.json()) as Usuario[];

    if (estado) {
      estado.textContent = "";
    }

    extraerTabla(usuarios);
  } catch (error: unknown) {
    if (cuerpoTabla) {
      cuerpoTabla.innerHTML = "";
    }

    const mensaje = error instanceof Error ? error.message : String(error);

    if (estado) {
      estado.textContent = `Error al cargar el archivo usuarios: ${mensaje}`;
    }
  }
}

formulario?.addEventListener("submit", (event: SubmitEvent) => {
  event.preventDefault();

  const inputNombre = document.getElementById("INombre") as HTMLInputElement | null;
  const inputCorreo = document.getElementById("ICorreo") as HTMLInputElement | null;
  const rolSeleccionado = document.querySelector(
    'input[name="Eleccion"]:checked'
  ) as HTMLInputElement | null;

  const nombre = inputNombre?.value.trim() ?? "";
  const correo = inputCorreo?.value.trim() ?? "";

  if (!nombre || !correo || !rolSeleccionado) {
    return;
  }

  const nuevoUsuario: Usuario = {
    nombre,
    correo,
    rol: rolSeleccionado.value,
  };

  usuarios.push(nuevoUsuario);
  extraerTabla(usuarios);
  formulario.reset();
});

cargarUsuarios();

export {};