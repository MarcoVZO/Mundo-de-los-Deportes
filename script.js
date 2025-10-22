const deportes = [
  {
    id: 1,
    tipo: "futbol",
    titulo: "Final de la Champions League",
    img: "https://images.unsplash.com/photo-1517927033932-b3d06a812f45?q=80&w=1400",
    descripcion: "El Real Madrid se enfrenta al Manchester City en una final de alto nivel."
  },
  {
    id: 2,
    tipo: "baloncesto",
    titulo: "NBA Playoffs",
    img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=1400",
    descripcion: "Los equipos más fuertes compiten por el campeonato de la NBA."
  },
  {
    id: 3,
    tipo: "tenis",
    titulo: "Roland Garros 2025",
    img: "https://images.unsplash.com/photo-1508873699372-7ae27b0b1a32?q=80&w=1400",
    descripcion: "El torneo más prestigioso en tierra batida ha comenzado en París."
  }
];

const contenedor = document.getElementById('contenedor');

function mostrarDeportes(lista) {
  contenedor.innerHTML = '';
  lista.forEach(dep => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.innerHTML = `
      <img src="${dep.img}" alt="${dep.titulo}">
      <h3>${dep.titulo}</h3>
      <p>${dep.descripcion}</p>
      <small>${dep.tipo.toUpperCase()}</small>
    `;
    contenedor.appendChild(card);
  });
}

function filtrar(tipo) {
  if (tipo === 'todos') {
    mostrarDeportes(deportes);
  } else {
    const filtrados = deportes.filter(d => d.tipo === tipo);
    mostrarDeportes(filtrados);
  }
}

// Mostrar todos al inicio
mostrarDeportes(deportes);