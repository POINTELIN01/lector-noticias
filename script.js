const contenedor = document.getElementById("contenedor-noticias");

const API_KEY = "a2dcff113a064b71b862136968285ea3";

async function cargarNoticias() {

contenedor.innerHTML = "Cargando noticias de México...";

try {

const respuesta = await fetch(
`https://newsapi.org/v2/everything?q=mexico&language=es&sortBy=publishedAt&pageSize=10&apiKey=${API_KEY}`
);

if (!respuesta.ok) {
throw new Error("Error al obtener noticias");
}

const datos = await respuesta.json();

mostrarNoticias(datos.articles);

} catch (error) {
contenedor.innerHTML = "No se pudieron cargar las noticias.";
}

}

function mostrarNoticias(noticias) {

contenedor.innerHTML = "";

if (!noticias || noticias.length === 0) {
contenedor.innerHTML = "No hay noticias disponibles.";
return;
}

noticias
.sort(() => Math.random() - 0.5)
.slice(0, 5)
.forEach(noticia => {

const div = document.createElement("div");
div.classList.add("noticia");

div.innerHTML = `
<h3>${noticia.title}</h3>
<p><strong>Fecha:</strong> ${new Date(noticia.publishedAt).toLocaleDateString('es-MX')} 
${new Date(noticia.publishedAt).toLocaleTimeString('es-MX', {hour: '2-digit', minute:'2-digit'})}</p>
<p>${noticia.description || "Sin descripción"}</p>
<a href="${noticia.url}" target="_blank">Leer noticia completa</a>
`;

contenedor.appendChild(div);

});

}

cargarNoticias();