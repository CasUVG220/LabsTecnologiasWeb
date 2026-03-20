// Sección A
const habilidades = [
  "JavaScript",
  "CSS",
  "APIs REST",
  "HTML5",
  "Git",
  "Node.js",
];


// Sección B 
const mostrarEtiquetas = (lista) => {
  const contenedor = document.querySelector("#etiquetas");
  contenedor.innerHTML = "";

  lista.forEach((item) => {
    const span = document.createElement("span");
    span.classList.add("etiqueta");
    span.textContent = item;
    contenedor.appendChild(span);
  });
};


//  Sección C
const construirPerfil = (datos) => {
  return {
    nombre: datos.name,
    usuario: "@" + datos.login,
    email: datos.email || "No disponible",
    ciudad: datos.location || "Sin ubicación",
    avatar: datos.avatar_url,
  };
};


//  Sección D 
const renderizarPerfil = (perfil) => {
  document.querySelector("#nombre").textContent = perfil.nombre;
  document.querySelector("#usuario").textContent = perfil.usuario;
  document.querySelector("#email").textContent = perfil.email;
  document.querySelector("#ciudad").textContent = perfil.ciudad;
  document.querySelector("#avatar").src = perfil.avatar;
};


// Sección E
const cargarUsuario = async () => {
  const mensaje = document.querySelector("#mensaje");
  const tarjeta = document.querySelector("#tarjeta");
  const btn = document.querySelector("#btn");

  btn.disabled = true;
  mensaje.className = "";
  mensaje.textContent = "Cargando...";

  try {
    // 1. Fetch a la lista de usuarios
    const respuesta = await fetch("https://api.github.com/users");
    const lista = await respuesta.json();

    // Elegir un usuario al azar para que cambie en cada clic
    const indice = Math.floor(Math.random() * lista.length);
    const loginElegido = lista[indice].login;

    // Obtener el detalle 
    const respuestaDetalle = await fetch(`https://api.github.com/users/${loginElegido}`);
    const datos = await respuestaDetalle.json();

    // 3. Construir, renderizar 
    const perfil = construirPerfil(datos);
    renderizarPerfil(perfil);
    mostrarEtiquetas(habilidades);

    // Mostrar tarjeta
    tarjeta.style.display = "block";

    mensaje.textContent = "";

  } catch (error) {

    mensaje.classList.add("error");
    mensaje.textContent = "Error al cargar usuario";
  } finally {
    btn.disabled = false;
  }
};


//Sección F 
document.querySelector("#btn").addEventListener("click", cargarUsuario);
