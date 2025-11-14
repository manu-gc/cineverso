const filmes = [
  {
    id: "1",
    titulo: "Interestelar",
    poster: "https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg",
    sinopse: "Um grupo de exploradores viaja através de um buraco de minhoca na esperança de garantir a sobrevivência da humanidade.",
    comentarios: [
      {usuario: "Lucas", texto: "A trilha sonora me emocionou demais!"},
      {usuario: "Maria", texto: "O conceito de buracos negros e relatividade é fascinante."}
    ],
    avaliacao: 4,
    trailer: "https://youtu.be/UpGFBQOrZmQ?si=FH3NHuiaH3jbx_sp",
    assistir: "https://www.netflix.com/title/70305903",
    genero: "Ficção Científica",
    precos: {
      inteira: 32.00,
      meia: 16.00,
      vip: 48.00
    }
  },
  {
    id: "2",
    titulo: "A Origem",
    poster: "https://upload.wikimedia.org/wikipedia/pt/8/84/AOrigemPoster.jpg",
    sinopse: "Um ladrão que invade os sonhos das pessoas para roubar segredos é contratado para implantar uma ideia na mente de um alvo.",
    comentarios: [
      {usuario: "Ana", texto: "Cada camada de sonho é uma obra-prima visual!"},
      {usuario: "Pedro", texto: "Fiquei preso tentando entender o final."}
    ],
    avaliacao: 5,
    trailer: "https://youtu.be/R_VX0e0PX90?si=3nINKEekGreKAScL",
    assistir: "https://www.netflix.com/title/70131314",
    genero: "Ação",
    precos: {
      inteira: 30.00,
      meia: 15.00,
      vip: 45.00
    }
  },
  {
    id: "3",
    titulo: "Stranger Things",
    poster: "https://www.europanet.com.br/superposter/images/vejapordentro/107041/107041.jpg",
    sinopse: "Stranger Things é uma série de televisão americana ambientada na década de 1980, que acompanha um grupo de jovens amigos na cidade fictícia de Hawkins, Indiana, enquanto investigam o desaparecimento misterioso de um amigo, Will Byers.",
    comentarios: [
      {usuario: "Fernanda", texto: "Muito informativo e interessante."},
      {usuario: "Rafael", texto: "Recomendo para todos os amantes de cinema!"}
    ],
    avaliacao: 3,
    trailer: "https://youtu.be/U4sndXXtrtE?si=jpyzvWD4f-XebmC6",
    assistir: "https://www.netflix.com/title/80057281",
    genero: "Série",
    precos: {
      inteira: 28.00,
      meia: 14.00,
      vip: 42.00
    }
  },
  {
    id: "4",
    titulo: "Os Vingadores",
    poster: "https://br.web.img2.acsta.net/medias/nmedia/18/89/43/82/20052140.jpg",
    sinopse: "Super-heróis unem forças para salvar o mundo de uma ameaça alienígena.",
    comentarios: [
      {usuario: "Carlos", texto: "A química entre os personagens é incrível!"},
      {usuario: "Julia", texto: "Melhor filme de super-heróis até agora."}
    ],
    avaliacao: 4,
    trailer: "https://youtu.be/KeNEGtsCWEk?si=g__jEGkLvLI4mEJ6",
    assistir: "https://www.disneyplus.com/movies/marvels-the-avengers/7zF1iOVVGXOt",
    genero: "Ação",
    precos: {
      inteira: 35.00,
      meia: 17.50,
      vip: 52.50
    }
  },
  {
    id: "5",
    titulo: "Doutor Estranho no Multiverso da Loucura",
    poster: "https://upload.wikimedia.org/wikipedia/en/1/17/Doctor_Strange_in_the_Multiverse_of_Madness_poster.jpg",
    sinopse: "Doutor Estranho enfrenta ameaças em múltiplas dimensões para proteger a realidade.",
    comentarios: [
      {usuario: "Bruno", texto: "Visualmente impressionante e cheio de ação."},
      {usuario: "Lara", texto: "Gostei das reviravoltas, mas algumas partes ficaram confusas."}
    ],
    avaliacao: 4,
    trailer: "https://www.youtube.com/embed/aWzlQ2N6qqg",
    assistir: "https://www.disneyplus.com/movies/doctor-strange-in-the-multiverse-of-madness/2bZ7j07ZmxOJ",
    genero: "Ação",
    precos: {
      inteira: 34.00,
      meia: 17.00,
      vip: 51.00
    }
  },
  {
    id: "6",
    titulo: "Homem-Aranha: Sem Volta para Casa",
    poster: "https://cdn.awsli.com.br/2500x2500/1610/1610163/produto/177685283/poster-homem-aranha-sem-volta-para-casa-b-1af1c9ec.jpg",
    sinopse: "Peter Parker lida com as consequências de sua identidade revelada enquanto enfrenta ameaças multiversais.",
    comentarios: [
      {usuario: "Marcos", texto: "Fãs da Marvel vão amar todas as referências."},
      {usuario: "Sofia", texto: "Emocionante do começo ao fim!"}
    ],
    avaliacao: 5,
    trailer: "https://www.youtube.com/embed/JfVOs4VSpmA",
    assistir: "https://www.disneyplus.com/movies/spider-man-no-way-home/44RyA8cN8eYJ",
    genero: "Ação",
    precos: {
      inteira: 36.00,
      meia: 18.00,
      vip: 54.00
    }
  },
  {
    id: "invocacaoMal",
    titulo: "Invocação do Mal",
    poster: "https://br.web.img2.acsta.net/pictures/210/166/21016629_2013062820083878.jpg",
    sinopse: "Casos paranormais enfrentados pelos investigadores Ed e Lorraine Warren.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://www.youtube.com/embed/GQrrXceHn2E",
    assistir: "https://www.netflix.com/title/70202889",
    genero: "Terror",
    precos: {
      inteira: 29.00,
      meia: 14.50,
      vip: 43.50
    }
  },
  {
    id: "tenet",
    titulo: "Tenet",
    poster: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTRZYQK7rS8LRof6BS-1pmxGk9BRI6Mg2qdMQ&s",
    sinopse: "Um agente secreto manipula o tempo para impedir a Terceira Guerra Mundial.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://youtu.be/-DZ3RVJrqRI?si=xXiTJA09P5zdF1Ju",
    assistir: "https://www.netflix.com/title/81046657",
    genero: "Ação",
    precos: {
      inteira: 33.00,
      meia: 16.50,
      vip: 49.50
    }
  },
  {
    id: "joker",
    titulo: "Coringa",
    poster: "https://cdn.awsli.com.br/2500x2500/1610/1610163/produto/177680452/poster-joker-coringa-b-4682e065.jpg",
    sinopse: "A origem perturbadora do icônico vilão do Batman.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://youtu.be/621pfj0EfIc?si=0LjwVeY3F4DxVEoG",
    assistir: "https://www.hbomax.com/feature/urn:hbo:feature:GYA40QgghG1qfwgEAAAGB",
    genero: "Drama",
    precos: {
      inteira: 31.00,
      meia: 15.50,
      vip: 46.50
    }
  },
  {
    id: "parasita",
    titulo: "Parasita",
    poster: "https://br.web.img2.acsta.net/pictures/19/10/04/19/58/1046648.jpg",
    sinopse: "Uma família pobre tenta se infiltrar na vida de uma família rica.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://www.youtube.com/embed/5xH0HfJHsaY",
    assistir: "https://www.netflix.com/title/81026485",
    genero: "Thriller",
    precos: {
      inteira: 30.00,
      meia: 15.00,
      vip: 45.00
    }
  },
  {
    id: "vinganca",
    titulo: "John Wick",
    poster: "https://m.media-amazon.com/images/I/71+k2-r7vQL._UF894,1000_QL80_.jpg",
    sinopse: "Um ex-assassino volta à ação para se vingar.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://youtu.be/3OtwXTiygOM?si=JzkGkSB57K2qFbJM",
    assistir: "https://www.netflix.com/title/70203657",
    genero: "Ação",
    precos: {
      inteira: 32.00,
      meia: 16.00,
      vip: 48.00
    }
  },
  {
    id: "matrix",
    titulo: "Matrix",
    poster: "https://upload.wikimedia.org/wikipedia/pt/c/c1/The_Matrix_Poster.jpg",
    sinopse: "Um hacker descobre a realidade distorcida em que vive.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://youtu.be/mPYfd6PCmYY?si=k1uqZP5dimSktWZL",
    assistir: "https://www.netflix.com/title/20557937",
    genero: "Ficção Científica",
    precos: {
      inteira: 28.00,
      meia: 14.00,
      vip: 42.00
    }
  },
  {
    id: "avatar",
    titulo: "Avatar",
    poster: "https://upload.wikimedia.org/wikipedia/pt/b/b0/Avatar-Teaser-Poster.jpg",
    sinopse: "Em um mundo alienígena, um soldado se junta a uma tribo nativa.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://www.youtube.com/embed/5PSNL1qE6VY",
    assistir: "https://www.disneyplus.com/movies/avatar/1k7SbrGkWss6",
    genero: "Aventura",
    precos: {
      inteira: 35.00,
      meia: 17.50,
      vip: 52.50
    }
  },
  {
    id: "got",
    titulo: "Game of Thrones",
    poster: "https://m.media-amazon.com/images/M/MV5BMTNhMDJmNmYtNDQ5OS00ODdlLWE0ZDAtZTgyYTIwNDY3OTU3XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
    sinopse: "Lutas pelo poder e disputas pelo Trono de Ferro.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://www.youtube.com/embed/bjqEWgDVPe0",
    assistir: "https://www.hbomax.com/series/urn:hbo:series:GVU6t8A5-29rDwgEAAAJf",
    genero: "Fantasia",
    precos: {
      inteira: 37.00,
      meia: 18.50,
      vip: 55.50
    }
  },
  {
    id: "friends",
    titulo: "Friends",
    poster: "https://image.tmdb.org/t/p/original/2koX1xLkpTQM4IZebYvKysFW1Nh.jpg",
    sinopse: "Acompanhe as vidas de six amigos em Nova York.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://youtu.be/PFcCyf39Ozs?si=vT0r3oIIlSrePt8o",
    assistir: "https://www.netflix.com/title/70153404",
    genero: "Comédia",
    precos: {
      inteira: 26.00,
      meia: 13.00,
      vip: 39.00
    }
  },
  {
    id: "breakingbad",
    titulo: "Breaking Bad",
    poster: "https://m.media-amazon.com/images/I/51fWOBx3agL._UF894,1000_QL80_.jpg",
    sinopse: "Um professor de química se torna fabricante de metanfetamina.",
    comentarios: [],
    avaliacao: 0,
    trailer: "https://youtu.be/XrVlzrRECY4?si=ptr9TlPdUC2MiJmp",
    assistir: "https://www.netflix.com/title/70143836",
    genero: "Drama",
    precos: {
      inteira: 29.00,
      meia: 14.50,
      vip: 43.50
    }
  }
];

let filmeAtualId = null;
let usuarioLogado = null;

document.addEventListener('DOMContentLoaded', function() {
  carregarCatalogo();
  configurarEventos();
});

function carregarCatalogo() {
  const catalogo = document.querySelector('.catalogo');
  catalogo.innerHTML = '';
  
  filmes.slice(0, 6).forEach(filme => {
    const item = document.createElement('div');
    item.className = 'item';
    item.setAttribute('data-id', filme.id);
    item.style.backgroundImage = `url('${filme.poster}')`;
    
    item.innerHTML = `
      <div class="item-overlay">
        <button class="btn-reservar" onclick="reservarFilme('${filme.id}', event)">Reservar</button>
      </div>
    `;
    
    item.addEventListener('click', (e) => {
      if (!e.target.classList.contains('btn-reservar')) {
        filmeAtualId = filme.id;
        carregarDetalhes(filme.id);
        mostrarPagina('detalhes');
      }
    });
    
    catalogo.appendChild(item);
  });
}

function configurarEventos() {
  document.getElementById('formCadastro').addEventListener('submit', function(e) {
    e.preventDefault();
    const nome = this.querySelector('input[type="text"]').value.trim();
    if (nome) {
      usuarioLogado = nome;
      atualizarMenuUsuario();
      mostrarPagina('home');
    }
  });

  document.getElementById('formLogin').addEventListener('submit', function(e) {
    e.preventDefault();
    const email = this.querySelector('input[type="email"]').value.trim();
    if (email) {
      usuarioLogado = email.split('@')[0];
      atualizarMenuUsuario();
      mostrarPagina('home');
    }
  });

  const buscaInput = document.getElementById('buscaInput');
  const sugestoesDiv = document.getElementById('sugestoes');

  buscaInput.addEventListener('input', () => {
    const texto = buscaInput.value.trim().toLowerCase();
    if(texto.length === 0) {
      sugestoesDiv.style.display = 'none';
      sugestoesDiv.innerHTML = '';
      return;
    }
    
    const resultados = filmes.filter(f => f.titulo.toLowerCase().includes(texto));
    if(resultados.length === 0){
      sugestoesDiv.innerHTML = '<div>Nenhum resultado encontrado</div>';
      sugestoesDiv.style.display = 'block';
      return;
    }
    
    sugestoesDiv.innerHTML = resultados.map(f => `
      <div data-id="${f.id}">
        <img src="${f.poster}" alt="Poster ${f.titulo}">
        <span>${f.titulo}</span>
        <span class="genero">${f.genero}</span>
      </div>
    `).join('');
    sugestoesDiv.style.display = 'block';

    document.querySelectorAll('#sugestoes div').forEach(div => {
      div.addEventListener('click', () => {
        const id = div.getAttribute('data-id');
        filmeAtualId = id;
        carregarDetalhes(id);
        mostrarPagina('detalhes');
        sugestoesDiv.style.display = 'none';
        buscaInput.value = '';
      });
    });
  });

  buscaInput.addEventListener('keydown', e => {
    if(e.key === 'Escape'){
      sugestoesDiv.style.display = 'none';
      sugestoesDiv.innerHTML = '';
      buscaInput.value = '';
    }
  });

  document.getElementById('btnBuscar').addEventListener('click', () => {
    const texto = buscaInput.value.trim().toLowerCase();
    if(!texto) return;
    
    const resultado = filmes.find(f => f.titulo.toLowerCase() === texto);
    if(resultado){
      filmeAtualId = resultado.id;
      carregarDetalhes(resultado.id);
      mostrarPagina('detalhes');
      sugestoesDiv.style.display = 'none';
      buscaInput.value = '';
    } else {
      alert('Filme não encontrado na busca.');
    }
  });

  document.querySelectorAll('#avaliacao .estrela').forEach(estrela => {
    estrela.addEventListener('click', () => {
      const nota = parseInt(estrela.getAttribute('data-star'));
      if (filmeAtualId) {
        const filme = encontrarFilme(filmeAtualId);
        if (filme) {
          filme.avaliacao = nota;
          atualizarAvaliacao(nota);
          alert(`Você avaliou ${filme.titulo} com ${nota} estrela(s)!`);
        }
      }
    });
  });
}

function encontrarFilme(id) {
  return filmes.find(f => f.id === id);
}

function mostrarPagina(pagina) {
  document.querySelectorAll('.pagina').forEach(div => {
    div.classList.remove('ativa');
  });
  document.getElementById(pagina).classList.add('ativa');
  
  if(pagina === 'home') {
    document.getElementById('buscaInput').value = '';
    document.getElementById('sugestoes').style.display = 'none';
  }
}

function carregarDetalhes(id) {
  const filme = encontrarFilme(id);
  if (!filme) return;
  
  document.getElementById('tituloFilme').textContent = filme.titulo;
  document.getElementById('posterFilme').src = filme.poster;
  document.getElementById('posterFilme').alt = `Pôster de ${filme.titulo}`;
  document.getElementById('sinopseFilme').textContent = filme.sinopse;

  const container = document.getElementById('comentarios');
  container.innerHTML = '';
  
  if(filme.comentarios && filme.comentarios.length > 0){
    filme.comentarios.forEach(c => {
      const p = document.createElement('p');
      p.innerHTML = `<strong>${c.usuario}:</strong> ${c.texto}`;
      container.appendChild(p);
    });
  }

  atualizarAvaliacao(filme.avaliacao || 0);

  const trailerC = document.getElementById('trailerContainer');
  const trailerF = document.getElementById('trailerFilme');

  if(filme.trailer){
    trailerC.style.display = 'block';
    let trailerUrl = filme.trailer;
    if (trailerUrl.includes('youtu.be')) {
      trailerUrl = trailerUrl.replace('youtu.be', 'youtube.com/embed');
    } else if (trailerUrl.includes('youtube.com/watch')) {
      trailerUrl = trailerUrl.replace('watch?v=', 'embed/');
    }
    trailerF.src = trailerUrl + "?autoplay=0&rel=0";
  } else {
    trailerC.style.display = 'none';
    trailerF.src = '';
  }
}

function atualizarAvaliacao(nota) {
  const estrelas = document.querySelectorAll('#avaliacao .estrela');
  estrelas.forEach((estrela, index) => {
    if (index < nota) {
      estrela.classList.add('selecionada');
      estrela.style.color = '#FFD700';
    } else {
      estrela.classList.remove('selecionada');
      estrela.style.color = '#444';
    }
  });
}

function atualizarMenuUsuario() {
  document.getElementById('menuNav').innerHTML =
    `<span style="color:#FFD700; font-weight:bold;">Olá, ${usuarioLogado}</span>`;
}

function reservarFilme(id, event) {
  event.stopPropagation(); 
  filmeAtualId = id;
  mostrarPaginaReserva(id);
}

function reservarFilmeAtual() {
  if (!filmeAtualId) return;
  mostrarPaginaReserva(filmeAtualId);
}

function mostrarPaginaReserva(id) {
  const filme = encontrarFilme(id);
  if (!filme) return;

  document.getElementById('tituloReserva').textContent = `Reserva: ${filme.titulo}`;
  document.getElementById('posterReserva').src = filme.poster;
  document.getElementById('posterReserva').alt = `Pôster de ${filme.titulo}`;
  document.getElementById('sinopseReserva').textContent = filme.sinopse;

  if (filme.precos) {
    document.getElementById('precoInteira').textContent = `R$ ${filme.precos.inteira.toFixed(2).replace('.', ',')}`;
    document.getElementById('precoMeia').textContent = `R$ ${filme.precos.meia.toFixed(2).replace('.', ',')}`;
    document.getElementById('precoVip').textContent = `R$ ${filme.precos.vip.toFixed(2).replace('.', ',')}`;
  }

  const datas = ['15/12/2025', '16/12/2025', '17/12/2025'];
  const horarios = ['18:30', '20:30', '22:00'];
  const salas = ['Sala 3', 'Sala 5', 'Sala 7', 'Sala VIP'];
  
  document.getElementById('dataSessao').textContent = datas[Math.floor(Math.random() * datas.length)];
  document.getElementById('horarioSessao').textContent = horarios[Math.floor(Math.random() * horarios.length)];
  document.getElementById('salaSessao').textContent = salas[Math.floor(Math.random() * salas.length)];

  mostrarPagina('reserva');
}

function comprarIngresso(tipo) {
  if (!usuarioLogado) {
    alert('Você precisa estar logado para comprar ingressos!');
    mostrarPagina('login');
    return;
  }

  const filme = encontrarFilme(filmeAtualId);
  if (!filme) return;

  const preco = filme.precos[tipo.toLowerCase()];
  alert(`Compra realizada com sucesso!\n\nIngresso: ${tipo} para ${filme.titulo}\nValor: R$ ${preco.toFixed(2).replace('.', ',')}\n\nObrigado, ${usuarioLogado}!`);
}

function assistirFilme() {
  const filme = encontrarFilme(filmeAtualId);
  if (filme && filme.assistir) {
    window.open(filme.assistir, '_blank');
  }
}

function adicionarComentario() {
  if (!filmeAtualId) return;

  if (!usuarioLogado) {
    alert('Você precisa estar logado para comentar!');
    return;
  }

  const input = document.getElementById('comentarioInput');
  const texto = input.value.trim();

  if (texto === '') {
    alert('Digite um comentário antes de enviar.');
    return;
  }

  const filme = encontrarFilme(filmeAtualId);
  if (!filme) return;

  if (!filme.comentarios) filme.comentarios = [];
  filme.comentarios.push({usuario: usuarioLogado, texto});

  const container = document.getElementById('comentarios');
  const p = document.createElement('p');
  p.innerHTML = `<strong>${usuarioLogado}:</strong> ${texto}`;
  container.appendChild(p);

  input.value = '';
}