const API_BASE = "https://portfolio-api-three-black.vercel.app/api/v1";
const ITSON_ID = "252605"; // Reemplaza con tu ItsonId real
const contenedor = document.getElementById("proyectos");
const loadingMsg = document.getElementById("loading");

// Número máximo de proyectos a mostrar
const MAX_PROYECTOS = 2;

async function cargarProyectos() {
  try {
    const res = await fetch(`${API_BASE}/publicProjects/${ITSON_ID}`);
    const proyectos = await res.json();

    contenedor.innerHTML = "";

    if (!proyectos || proyectos.length === 0) {
      contenedor.innerHTML = "<p>No hay proyectos públicos disponibles</p>";
      return;
    }

    // Ordenar por fecha de creación (suponiendo que _id es de MongoDB)
    const proyectosOrdenados = proyectos.sort((a, b) => {
      return parseInt(b._id.substring(0, 8), 16) - parseInt(a._id.substring(0, 8), 16);
    });

    // Tomar solo los últimos X proyectos
    const proyectosRecientes = proyectosOrdenados.slice(0, MAX_PROYECTOS);

    proyectosRecientes.forEach(p => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <h3>${p.title}</h3>
        <p>${p.description}</p>
      `;
      contenedor.appendChild(card);
    });

  } catch (error) {
    console.error("Error en la API:", error);
    contenedor.innerHTML = "<p>Error en la API: Desconocido</p>";
  }
}

// Ejecutar al cargar la página
cargarProyectos();
