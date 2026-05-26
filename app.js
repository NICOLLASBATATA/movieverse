const CATEGORIES = ["Ação", "Terror", "Comédia", "Ficção Científica", "Animação"];
const FAVORITES_KEY = "movieverse:favorites";

const movies = [
  {
    id: 1,
    nome: "Mad Max: Estrada da Fúria",
    categoria: "Ação",
    nota: 8.1,
    imagem: "https://image.tmdb.org/t/p/w500/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg",
    trailer: "hEJnMQG9ev8",
    descricao: "Em um deserto brutal, uma guerreira rebelde cruza o caminho de Max e acelera uma fuga explosiva contra um tirano."
  },
  {
    id: 2,
    nome: "John Wick",
    categoria: "Ação",
    nota: 7.4,
    imagem: "https://image.tmdb.org/t/p/w500/fZPSd91yGE9fCcCe6OoQr6E3Bev.jpg",
    trailer: "2AUmvWm5ZDQ",
    descricao: "Um ex-assassino volta ao submundo para cobrar uma dívida de sangue em uma jornada precisa, elegante e implacável."
  },
  {
    id: 3,
    nome: "Top Gun: Maverick",
    categoria: "Ação",
    nota: 8.3,
    imagem: "https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
    trailer: "giXco2jaZ_4",
    descricao: "Maverick retorna para treinar uma nova geração de pilotos em uma missão aérea quase impossível."
  },
  {
    id: 4,
    nome: "Gladiador",
    categoria: "Ação",
    nota: 8.5,
    imagem: "https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg",
    trailer: "owK1qxDselE",
    descricao: "Traído pelo império, um general romano se transforma em gladiador e busca justiça na arena."
  },
  {
    id: 5,
    nome: "Missão: Impossível - Efeito Fallout",
    categoria: "Ação",
    nota: 7.7,
    imagem: "https://image.tmdb.org/t/p/w500/AkJQpZp9WoNdj7pLYSj1L0RcMMN.jpg",
    trailer: "wb49-oV0F78",
    descricao: "Ethan Hunt corre contra o tempo depois que uma missão falha ameaça colocar armas nucleares nas mãos erradas."
  },
  {
    id: 6,
    nome: "Duro de Matar",
    categoria: "Ação",
    nota: 8.2,
    imagem: "https://image.tmdb.org/t/p/w500/yFihWxQcmqcaBR31QM6Y8gT6aYV.jpg",
    trailer: "2TQ-pOvI6Xo",
    descricao: "Um policial de Nova York enfrenta terroristas sozinho em um arranha-céu tomado durante uma festa de Natal."
  },
  {
    id: 7,
    nome: "O Cavaleiro das Trevas",
    categoria: "Ação",
    nota: 9.0,
    imagem: "https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    trailer: "EXeTwQWrcwY",
    descricao: "Batman encara seu maior teste quando o Coringa transforma Gotham em um tabuleiro de caos moral."
  },
  {
    id: 8,
    nome: "O Protetor",
    categoria: "Ação",
    nota: 7.2,
    imagem: "https://image.tmdb.org/t/p/w500/9u4yW7yPA0BQ2pv9XwiNzItwvp8.jpg",
    trailer: "VjctHUEmutw",
    descricao: "Um homem reservado revela habilidades letais para proteger uma jovem de uma rede criminosa."
  },
  {
    id: 9,
    nome: "Pantera Negra",
    categoria: "Ação",
    nota: 7.3,
    imagem: "https://image.tmdb.org/t/p/w500/uxzzxijgPIY7slzFvMotPv8wjKA.jpg",
    trailer: "xjDjIWPwcPU",
    descricao: "T'Challa assume o trono de Wakanda enquanto forças externas e internas desafiam seu futuro como rei."
  },
  {
    id: 10,
    nome: "Matrix",
    categoria: "Ação",
    nota: 8.7,
    imagem: "https://image.tmdb.org/t/p/w500/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    trailer: "vKQi3bBA1y8",
    descricao: "Um hacker descobre que sua realidade é uma simulação e entra em uma guerra contra as máquinas."
  },
  {
    id: 11,
    nome: "O Exorcista",
    categoria: "Terror",
    nota: 8.1,
    imagem: "https://image.tmdb.org/t/p/w500/4ucLGcXVVSVnsfkGtbLY4XAius8.jpg",
    trailer: "YDGw1MTEe9k",
    descricao: "Uma mãe busca ajuda quando a filha passa por uma possessão aterradora que desafia a fé e a razão."
  },
  {
    id: 12,
    nome: "Invocação do Mal",
    categoria: "Terror",
    nota: 7.5,
    imagem: "https://image.tmdb.org/t/p/w500/wVYREutTvI2tmxr6ujrHT704wGF.jpg",
    trailer: "k10ETZ41q5o",
    descricao: "Investigadores paranormais enfrentam uma entidade sombria que domina uma casa de família."
  },
  {
    id: 13,
    nome: "Corra!",
    categoria: "Terror",
    nota: 7.8,
    imagem: "https://image.tmdb.org/t/p/w500/tFXcEccSQMf3lfhfXKSU9iRBpa3.jpg",
    trailer: "DzfpyUB60YY",
    descricao: "Uma visita aos pais da namorada se transforma em uma descoberta perturbadora sobre controle e identidade."
  },
  {
    id: 14,
    nome: "Hereditário",
    categoria: "Terror",
    nota: 7.3,
    imagem: "https://image.tmdb.org/t/p/w500/p9fmuz2Oj3HtEJEqbIwkFGUhVXD.jpg",
    trailer: "V6wWKNij_1M",
    descricao: "Depois da morte da avó, uma família começa a desvendar segredos macabros herdados por gerações."
  },
  {
    id: 15,
    nome: "It: A Coisa",
    categoria: "Terror",
    nota: 7.3,
    imagem: "https://image.tmdb.org/t/p/w500/9E2y5Q7WlCVNEhP5GiVTjhEhx1o.jpg",
    trailer: "xKJmEC5ieOk",
    descricao: "Crianças de uma pequena cidade enfrentam uma criatura antiga que assume a forma de seus medos."
  },
  {
    id: 16,
    nome: "Um Lugar Silencioso",
    categoria: "Terror",
    nota: 7.5,
    imagem: "https://image.tmdb.org/t/p/w500/nAU74GmpUk7t5iklEp3bufwDq4n.jpg",
    trailer: "WR7cc5t7tv8",
    descricao: "Uma família vive em silêncio absoluto para sobreviver a criaturas que caçam pelo som."
  },
  {
    id: 17,
    nome: "A Bruxa",
    categoria: "Terror",
    nota: 7.0,
    imagem: "https://image.tmdb.org/t/p/w500/zap5hpFCWSvdWSuPGAQyjUv2wAC.jpg",
    trailer: "iQXmlf3Sefg",
    descricao: "No século XVII, uma família isolada mergulha em paranoia, fé radical e forças sobrenaturais."
  },
  {
    id: 18,
    nome: "Midsommar",
    categoria: "Terror",
    nota: 7.1,
    imagem: "https://image.tmdb.org/t/p/w500/7LEI8ulZzO5gy9Ww2NVCrKmHeDZ.jpg",
    trailer: "1Vnghdsjmd0",
    descricao: "Uma viagem para um festival sueco revela rituais cada vez mais desconfortáveis sob a luz do dia."
  },
  {
    id: 19,
    nome: "Pânico",
    categoria: "Terror",
    nota: 7.4,
    imagem: "https://image.tmdb.org/t/p/w500/aXAByjBN8UhaYvotqRCwa5MsMGu.jpg",
    trailer: "i3J6ACKQ7K0",
    descricao: "Um assassino mascarado aterroriza jovens enquanto brinca com as regras dos filmes de terror."
  },
  {
    id: 20,
    nome: "O Iluminado",
    categoria: "Terror",
    nota: 8.4,
    imagem: "https://image.tmdb.org/t/p/w500/xazWoLealQwEgqZ89MLZklLZD3k.jpg",
    trailer: "S014oGZiSdI",
    descricao: "Um escritor se isola com a família em um hotel vazio, onde sua mente começa a ruir violentamente."
  },
  {
    id: 21,
    nome: "Se Beber, Não Case!",
    categoria: "Comédia",
    nota: 7.7,
    imagem: "https://image.tmdb.org/t/p/w500/uluhlXubGu1VxU63X9VHCLWDAYP.jpg",
    trailer: "tcdUhdOlz9M",
    descricao: "Depois de uma despedida em Las Vegas, amigos acordam sem lembrar de nada e precisam encontrar o noivo."
  },
  {
    id: 22,
    nome: "As Branquelas",
    categoria: "Comédia",
    nota: 5.8,
    imagem: "https://image.tmdb.org/t/p/w500/aJZOcorpgloDLkPP6ED0t9sXjNu.jpg",
    trailer: "aeVkbNka9HM",
    descricao: "Dois agentes do FBI se disfarçam como socialites em uma missão absurda cheia de confusões."
  },
  {
    id: 23,
    nome: "Superbad",
    categoria: "Comédia",
    nota: 7.6,
    imagem: "https://image.tmdb.org/t/p/w500/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg",
    trailer: "4eaZ_48ZYog",
    descricao: "Dois amigos tentam tornar a última festa do ensino médio inesquecível antes da faculdade."
  },
  {
    id: 24,
    nome: "Todo Mundo em Pânico",
    categoria: "Comédia",
    nota: 6.3,
    imagem: "https://image.tmdb.org/t/p/w500/lRQiJXETkCnVVurHmglNvMXrZOx.jpg",
    trailer: "HTLPULt0eJ4",
    descricao: "Uma paródia debochada dos slashers e dos maiores clichês do terror adolescente."
  },
  {
    id: 25,
    nome: "Apertem os Cintos... O Piloto Sumiu!",
    categoria: "Comédia",
    nota: 7.7,
    imagem: "https://image.tmdb.org/t/p/w500/7Q3efxd3AF1vQjlSxnlerSA7RzN.jpg",
    trailer: "07pPmCfKi3U",
    descricao: "Um voo desgovernado vira palco para uma sequência de piadas rápidas e absurdas."
  },
  {
    id: 26,
    nome: "O Máskara",
    categoria: "Comédia",
    nota: 6.9,
    imagem: "https://image.tmdb.org/t/p/w500/zJUvFtaGPQkcQYE8nmhU66ESpWe.jpg",
    trailer: "LZl69yk5lEY",
    descricao: "Um bancário tímido encontra uma máscara mágica que libera seu alter ego mais caótico."
  },
  {
    id: 27,
    nome: "Gente Grande",
    categoria: "Comédia",
    nota: 6.0,
    imagem: "https://image.tmdb.org/t/p/w500/cQGM5k1NtU85n4TUlrOrwijSCcm.jpg",
    trailer: "e01NVCveGkg",
    descricao: "Amigos de infância se reencontram com suas famílias e descobrem que crescer não significa amadurecer."
  },
  {
    id: 28,
    nome: "Debi & Loide",
    categoria: "Comédia",
    nota: 7.3,
    imagem: "https://image.tmdb.org/t/p/w500/4LdpBXiCyGKkR8FGHgjKlphrfUc.jpg",
    trailer: "l13yPhimE3o",
    descricao: "Dois amigos desastrados atravessam o país para devolver uma mala e acumulam confusões monumentais."
  },
  {
    id: 29,
    nome: "Zumbilândia",
    categoria: "Comédia",
    nota: 7.6,
    imagem: "https://image.tmdb.org/t/p/w500/dUkAmAyPVqubSBNRjRqCgHggZcK.jpg",
    trailer: "8m9EVP8X7N8",
    descricao: "Sobreviventes improváveis cruzam um apocalipse zumbi com regras, sarcasmo e muita energia."
  },
  {
    id: 30,
    nome: "Escola de Rock",
    categoria: "Comédia",
    nota: 7.2,
    imagem: "https://image.tmdb.org/t/p/w500/zXLXaepIBvFVLU25DH3wv4IPSbe.jpg",
    trailer: "XCwy6lW5Ixc",
    descricao: "Um músico falido vira professor substituto e transforma uma turma em uma banda de rock."
  },
  {
    id: 31,
    nome: "Interestelar",
    categoria: "Ficção Científica",
    nota: 8.7,
    imagem: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    trailer: "zSWdZVtXT7E",
    descricao: "Astronautas atravessam um buraco de minhoca em busca de um futuro para a humanidade."
  },
  {
    id: 32,
    nome: "A Origem",
    categoria: "Ficção Científica",
    nota: 8.8,
    imagem: "https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    trailer: "YoHD9XEInc0",
    descricao: "Um ladrão invade sonhos para roubar segredos e encara a missão impossível de plantar uma ideia."
  },
  {
    id: 33,
    nome: "Blade Runner 2049",
    categoria: "Ficção Científica",
    nota: 8.0,
    imagem: "https://image.tmdb.org/t/p/w500/gajva2L0rPYkEWjzgFlBXCAVBE5.jpg",
    trailer: "gCcx85zbxz4",
    descricao: "Um blade runner descobre um segredo capaz de redefinir a fronteira entre humano e replicante."
  },
  {
    id: 34,
    nome: "Duna",
    categoria: "Ficção Científica",
    nota: 8.0,
    imagem: "https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    trailer: "n9xhJrPXop4",
    descricao: "Paul Atreides entra no centro de uma disputa galáctica pelo planeta mais valioso do universo."
  },
  {
    id: 35,
    nome: "A Chegada",
    categoria: "Ficção Científica",
    nota: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg",
    trailer: "tFMo3UJ4B4g",
    descricao: "Uma linguista tenta se comunicar com visitantes alienígenas antes que o medo cause uma guerra global."
  },
  {
    id: 36,
    nome: "Gravidade",
    categoria: "Ficção Científica",
    nota: 7.7,
    imagem: "https://image.tmdb.org/t/p/w500/kZ2nZw8D681aphje8NJi8EfbL1U.jpg",
    trailer: "OiTiKOy59o4",
    descricao: "Após um desastre no espaço, uma astronauta luta para sobreviver em órbita sem comunicação."
  },
  {
    id: 37,
    nome: "Perdido em Marte",
    categoria: "Ficção Científica",
    nota: 8.0,
    imagem: "https://image.tmdb.org/t/p/w500/3ndAx3weG6KDkJIRMCi5vXX6Dyb.jpg",
    trailer: "ej3ioOneTy8",
    descricao: "Preso em Marte, um astronauta usa ciência, humor e improviso para continuar vivo."
  },
  {
    id: 38,
    nome: "Ex Machina",
    categoria: "Ficção Científica",
    nota: 7.7,
    imagem: "https://image.tmdb.org/t/p/w500/dmJW8IAKHKxFNiUnoDR7JfsK7Rp.jpg",
    trailer: "EoQuVnKhxaM",
    descricao: "Um programador avalia uma inteligência artificial e entra em um jogo psicológico perigoso."
  },
  {
    id: 39,
    nome: "Avatar",
    categoria: "Ficção Científica",
    nota: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/jRXYjXNq0Cs2TcJjLkki24MLp7u.jpg",
    trailer: "5PSNL1qE6VY",
    descricao: "Em Pandora, um ex-fuzileiro se conecta a uma nova vida e precisa escolher entre dois mundos."
  },
  {
    id: 40,
    nome: "Distrito 9",
    categoria: "Ficção Científica",
    nota: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/tuGlQkqLxnodDSk6mp5c2wvxUEd.jpg",
    trailer: "DyLUwOcR5pk",
    descricao: "Alienígenas refugiados vivem segregados na Terra enquanto uma corporação tenta explorar sua tecnologia."
  },
  {
    id: 41,
    nome: "Toy Story",
    categoria: "Animação",
    nota: 8.3,
    imagem: "https://image.tmdb.org/t/p/w500/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg",
    trailer: "v-PjgYDrg70",
    descricao: "Brinquedos ganham vida quando humanos não estão por perto e descobrem o valor da amizade."
  },
  {
    id: 42,
    nome: "Homem-Aranha no Aranhaverso",
    categoria: "Animação",
    nota: 8.4,
    imagem: "https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg",
    trailer: "g4Hbz2jLxvQ",
    descricao: "Miles Morales encontra heróis de outras dimensões e aprende seu próprio jeito de ser Homem-Aranha."
  },
  {
    id: 43,
    nome: "Divertida Mente",
    categoria: "Animação",
    nota: 8.1,
    imagem: "https://image.tmdb.org/t/p/w500/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg",
    trailer: "seMwpP0yeu4",
    descricao: "Dentro da mente de Riley, emoções tentam guiá-la por uma mudança difícil de vida."
  },
  {
    id: 44,
    nome: "Procurando Nemo",
    categoria: "Animação",
    nota: 8.2,
    imagem: "https://image.tmdb.org/t/p/w500/eHuGQ10FUzK1mdOY69wF5pGgEf5.jpg",
    trailer: "SPHfeNgogVs",
    descricao: "Um peixe-palhaço atravessa o oceano para encontrar o filho, aprendendo a confiar no caminho."
  },
  {
    id: 45,
    nome: "Shrek",
    categoria: "Animação",
    nota: 7.9,
    imagem: "https://image.tmdb.org/t/p/w500/iB64vpL3dIObOtMZgX3RqdVdQDc.jpg",
    trailer: "CwXOrWvPBPk",
    descricao: "Um ogro solitário parte em uma missão que vira de cabeça para baixo os contos de fadas."
  },
  {
    id: 46,
    nome: "Viva: A Vida é uma Festa",
    categoria: "Animação",
    nota: 8.4,
    imagem: "https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg",
    trailer: "Rvr68u6k5sI",
    descricao: "Miguel entra no mundo dos mortos e descobre laços familiares escondidos pela música."
  },
  {
    id: 47,
    nome: "WALL-E",
    categoria: "Animação",
    nota: 8.4,
    imagem: "https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg",
    trailer: "CZ1CATNbXg0",
    descricao: "Um robô coletor de lixo encontra amor e esperança em uma Terra abandonada."
  },
  {
    id: 48,
    nome: "Os Incríveis",
    categoria: "Animação",
    nota: 8.0,
    imagem: "https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg",
    trailer: "-UaGUdNJdRQ",
    descricao: "Uma família de super-heróis aposentados volta à ação para enfrentar uma ameaça tecnológica."
  },
  {
    id: 49,
    nome: "Como Treinar o Seu Dragão",
    categoria: "Animação",
    nota: 8.1,
    imagem: "https://image.tmdb.org/t/p/w500/ygGmAO60t8GyqUo9xYeYxSZAR3b.jpg",
    trailer: "oKiYuIsPxYk",
    descricao: "Um jovem viking cria uma amizade inesperada com um dragão e muda o destino de sua vila."
  },
  {
    id: 50,
    nome: "Ratatouille",
    categoria: "Animação",
    nota: 8.1,
    imagem: "https://image.tmdb.org/t/p/w500/t3vaWRPSf6WjDSamIkKDs1iQWna.jpg",
    trailer: "NgsQ8mVkN8w",
    descricao: "Um rato talentoso sonha em cozinhar em Paris e encontra um parceiro improvável na cozinha."
  }
];

const app = document.querySelector("#app");
const searchInput = document.querySelector("#searchInput");
const trailerModal = document.querySelector("#trailerModal");
const trailerFrame = document.querySelector("#trailerFrame");
const movieDetails = document.querySelector("#movieDetails");
const trailerFallback = document.querySelector("#trailerFallback");
const trailerFallbackLink = document.querySelector("#trailerFallbackLink");
const appHeader = document.querySelector("#appHeader");

let favorites = new Set(readFavorites());
let currentRoute = "home";

const icons = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7-11-7Z"/></svg>',
  heart: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>'
};

const directors = {
  1: "George Miller",
  2: "Chad Stahelski",
  3: "Joseph Kosinski",
  4: "Ridley Scott",
  5: "Christopher McQuarrie",
  6: "John McTiernan",
  7: "Christopher Nolan",
  8: "Antoine Fuqua",
  9: "Ryan Coogler",
  10: "Lana Wachowski e Lilly Wachowski",
  11: "William Friedkin",
  12: "James Wan",
  13: "Jordan Peele",
  14: "Ari Aster",
  15: "Andy Muschietti",
  16: "John Krasinski",
  17: "Robert Eggers",
  18: "Ari Aster",
  19: "Wes Craven",
  20: "Stanley Kubrick",
  21: "Todd Phillips",
  22: "Keenen Ivory Wayans",
  23: "Greg Mottola",
  24: "Keenen Ivory Wayans",
  25: "Jim Abrahams, David Zucker e Jerry Zucker",
  26: "Chuck Russell",
  27: "Dennis Dugan",
  28: "Peter Farrelly",
  29: "Ruben Fleischer",
  30: "Richard Linklater",
  31: "Christopher Nolan",
  32: "Christopher Nolan",
  33: "Denis Villeneuve",
  34: "Denis Villeneuve",
  35: "Denis Villeneuve",
  36: "Alfonso Cuarón",
  37: "Ridley Scott",
  38: "Alex Garland",
  39: "James Cameron",
  40: "Neill Blomkamp",
  41: "John Lasseter",
  42: "Bob Persichetti, Peter Ramsey e Rodney Rothman",
  43: "Pete Docter",
  44: "Andrew Stanton",
  45: "Andrew Adamson e Vicky Jenson",
  46: "Lee Unkrich",
  47: "Andrew Stanton",
  48: "Brad Bird",
  49: "Dean DeBlois e Chris Sanders",
  50: "Brad Bird"
};

function normalize(text) {
  return text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
}

function readFavorites() {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY)) || [];
  } catch {
    return [];
  }
}

function saveFavorites() {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify([...favorites]));
}

function topByCategory(category) {
  return movies
    .filter((movie) => movie.categoria === category)
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 10);
}

function getMovie(id) {
  return movies.find((movie) => movie.id === Number(id));
}

function renderSkeleton() {
  app.innerHTML = `
    <div class="skeleton-screen" aria-hidden="true">
      <div class="skeleton-hero"></div>
      <div class="skeleton-row">
        ${Array.from({ length: 6 }, () => '<div class="skeleton-card"></div>').join("")}
      </div>
    </div>
  `;
}

function imageWithFallback(movie) {
  return `
    <div class="poster-fallback"><span>${movie.nome}</span></div>
    <img src="${movie.imagem}" alt="Poster de ${movie.nome}" loading="lazy" onerror="this.remove()" />
  `;
}

function movieCard(movie, options = {}) {
  const rank = options.rank ? `<span class="rank">${options.rank}</span>` : "";
  const isFavorite = favorites.has(movie.id);

  return `
    <article class="movie-card" style="--i:${options.index || 0}" data-movie-card>
      <div class="poster-wrap">
        ${imageWithFallback(movie)}
        ${rank}
        <button class="icon-button favorite ${isFavorite ? "is-favorite" : ""}" type="button" data-favorite="${movie.id}" aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}">
          ${icons.heart}
        </button>
      </div>
      <div class="movie-info">
        <h3 class="movie-title">${movie.nome}</h3>
        <div class="card-meta">
          <span>${movie.categoria}</span>
          <span>•</span>
          <span class="rating">★ ${movie.nota.toFixed(1)}</span>
        </div>
        <div class="card-actions">
          <button class="mini-play" type="button" data-trailer="${movie.id}">Detalhes</button>
          <button class="icon-button" type="button" data-favorite="${movie.id}" aria-label="${isFavorite ? "Remover dos favoritos" : "Adicionar aos favoritos"}">
            ${icons.heart}
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderHero() {
  const destaque = getMovie(31);

  return `
    <section class="hero" style="--hero-image: url('${destaque.imagem}')">
      <div class="hero-content">
        <h1>${destaque.nome}</h1>
        <div class="hero-meta">
          <span>${destaque.categoria}</span>
          <span>•</span>
          <span class="rating">★ ${destaque.nota.toFixed(1)}</span>
          <span>•</span>
          <span>Filme destaque</span>
        </div>
        <p class="hero-copy">${destaque.descricao}</p>
        <div class="actions">
          <button class="btn btn-primary" type="button" data-trailer="${destaque.id}">
            ${icons.play}
            Ver detalhes
          </button>
          <button class="btn btn-ghost" type="button" data-favorite="${destaque.id}">
            ${favorites.has(destaque.id) ? icons.heart : icons.plus}
            ${favorites.has(destaque.id) ? "Favoritado" : "Minha lista"}
          </button>
        </div>
      </div>
    </section>
  `;
}

function renderRail(category, index) {
  const topMovies = topByCategory(category);
  const labels = {
    Ação: "🔥 Top 10 Ação",
    Terror: "👻 Top 10 Terror",
    Comédia: "😂 Top 10 Comédia",
    "Ficção Científica": "🚀 Top 10 Ficção Científica",
    Animação: "✨ Top 10 Animação"
  };

  return `
    <section class="section" style="--section-index:${index}">
      <div class="section-header">
        <h2>${labels[category]}</h2>
        <span class="section-count">${topMovies.length} filmes</span>
      </div>
      <div class="movie-rail" aria-label="${labels[category]}">
        ${topMovies.map((movie, movieIndex) => movieCard(movie, { rank: movieIndex + 1, index: movieIndex })).join("")}
      </div>
    </section>
  `;
}

function renderHome() {
  app.innerHTML = `
    <div class="page">
      ${renderHero()}
      <div class="content-stack">
        ${CATEGORIES.map(renderRail).join("")}
      </div>
    </div>
  `;
}

function renderCategories() {
  app.innerHTML = `
    <div class="page">
      <header class="page-head">
        <h1 class="page-title">Categorias</h1>
        <p>Explore todos os filmes do catálogo MovieVerse por gênero, com ranking automático por nota e cartões prontos para trailer e favoritos.</p>
      </header>
      ${CATEGORIES.map((category) => {
        const list = topByCategory(category);
        return `
          <section class="category-panel">
            <div class="section-header">
              <h2>${category}</h2>
              <span class="section-count">${list.length} títulos</span>
            </div>
            <div class="category-grid">
              ${list.map((movie, index) => movieCard(movie, { rank: index + 1, index })).join("")}
            </div>
          </section>
        `;
      }).join("")}
    </div>
  `;
}

function renderFavorites() {
  const favoriteMovies = movies
    .filter((movie) => favorites.has(movie.id))
    .sort((a, b) => b.nota - a.nota);

  if (!favoriteMovies.length) {
    app.innerHTML = `
      <div class="page">
        <header class="page-head">
          <h1 class="page-title">Favoritos</h1>
          <p>Seus filmes salvos aparecem aqui e ficam guardados no navegador com localStorage.</p>
        </header>
        <section class="empty-state">
          <div>
            <h2>Nenhum favorito ainda</h2>
            <p>Use o coração nos cards para montar sua lista.</p>
          </div>
        </section>
      </div>
    `;
    return;
  }

  app.innerHTML = `
    <div class="page">
      <header class="page-head">
        <h1 class="page-title">Favoritos</h1>
        <p>${favoriteMovies.length} ${favoriteMovies.length === 1 ? "filme salvo" : "filmes salvos"} na sua lista.</p>
      </header>
      <section class="category-panel">
        <div class="category-grid">
          ${favoriteMovies.map((movie, index) => movieCard(movie, { index })).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderSearch(query) {
  const term = normalize(query.trim());
  const results = movies.filter((movie) => {
    const searchable = normalize(`${movie.nome} ${movie.categoria} ${movie.descricao}`);
    return searchable.includes(term);
  });

  app.innerHTML = `
    <div class="page">
      <header class="page-head">
        <h1 class="page-title">Busca</h1>
        <p>${results.length} ${results.length === 1 ? "resultado encontrado" : "resultados encontrados"} para "${query}".</p>
      </header>
      ${
        results.length
          ? `<section class="category-panel"><div class="search-grid">${results.map((movie, index) => movieCard(movie, { index })).join("")}</div></section>`
          : `<section class="empty-state"><div><h2>Nada encontrado</h2><p>Tente buscar por nome, categoria ou tema.</p></div></section>`
      }
    </div>
  `;
}

function setActiveNav() {
  document.querySelectorAll(".nav-link").forEach((link) => {
    link.classList.toggle("is-active", link.dataset.route === currentRoute);
  });
}

function routeFromHash() {
  const route = window.location.hash.replace("#", "") || "home";
  return ["home", "categorias", "favoritos"].includes(route) ? route : "home";
}

function renderRoute() {
  currentRoute = routeFromHash();
  setActiveNav();

  if (searchInput.value.trim()) {
    renderSearch(searchInput.value);
    return;
  }

  renderSkeleton();
  window.setTimeout(() => {
    if (currentRoute === "categorias") renderCategories();
    if (currentRoute === "favoritos") renderFavorites();
    if (currentRoute === "home") renderHome();
  }, 260);
}

function toggleFavorite(id) {
  const movieId = Number(id);
  if (favorites.has(movieId)) {
    favorites.delete(movieId);
  } else {
    favorites.add(movieId);
  }
  saveFavorites();

  if (searchInput.value.trim()) {
    renderSearch(searchInput.value);
    return;
  }

  if (currentRoute === "favoritos") renderFavorites();
  if (currentRoute === "categorias") renderCategories();
  if (currentRoute === "home") renderHome();
}

function youtubeWatchUrl(videoId) {
  return `https://www.youtube.com/watch?v=${encodeURIComponent(videoId)}`;
}

function youtubeEmbedUrl(videoId) {
  const params = new URLSearchParams({
    autoplay: "1",
    rel: "0",
    modestbranding: "1",
    playsinline: "1"
  });

  if (window.location.origin && window.location.origin !== "null") {
    params.set("origin", window.location.origin);
  }

  return `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?${params.toString()}`;
}

function renderMovieDetails(movie) {
  return `
    <div class="details-poster">
      ${imageWithFallback(movie)}
      <div class="details-poster-shade"></div>
      <h2>${movie.nome}</h2>
    </div>
    <div class="details-content">
      <div>
        <div class="details-meta">
          <span>${movie.categoria}</span>
          <span>•</span>
          <span>Direção: ${directors[movie.id]}</span>
          <span>•</span>
          <span class="rating">★ ${movie.nota.toFixed(1)}</span>
        </div>
        <p>${movie.descricao}</p>
      </div>
      <button class="btn btn-primary details-trailer-btn" type="button" data-play-trailer="${movie.id}">
        ${icons.play}
        Assistir trailer
      </button>
    </div>
  `;
}

function openMovieDetails(id) {
  const movie = getMovie(id);
  if (!movie) return;
  const modalPanel = trailerModal.querySelector(".modal-panel");

  trailerFrame.src = "";
  movieDetails.hidden = false;
  movieDetails.innerHTML = renderMovieDetails(movie);
  trailerFallback.hidden = true;
  modalPanel.classList.remove("has-player", "has-fallback");
  trailerModal.classList.add("is-open");
  trailerModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function playTrailer(id) {
  const movie = getMovie(id);
  if (!movie) return;
  const isLocalFile = window.location.protocol === "file:";
  const modalPanel = trailerModal.querySelector(".modal-panel");

  trailerFallbackLink.href = youtubeWatchUrl(movie.trailer);
  trailerFallback.hidden = !isLocalFile;
  movieDetails.hidden = true;
  modalPanel.classList.toggle("has-player", !isLocalFile);
  modalPanel.classList.toggle("has-fallback", isLocalFile);
  trailerFrame.src = isLocalFile ? "" : youtubeEmbedUrl(movie.trailer);
}

function closeTrailer() {
  const modalPanel = trailerModal.querySelector(".modal-panel");
  trailerModal.classList.remove("is-open");
  trailerModal.setAttribute("aria-hidden", "true");
  trailerFrame.src = "";
  movieDetails.hidden = false;
  movieDetails.innerHTML = "";
  trailerFallback.hidden = true;
  modalPanel.classList.remove("has-player", "has-fallback");
  document.body.style.overflow = "";
}

app.addEventListener("click", (event) => {
  const favoriteButton = event.target.closest("[data-favorite]");
  const trailerButton = event.target.closest("[data-trailer]");

  if (favoriteButton) {
    toggleFavorite(favoriteButton.dataset.favorite);
  }

  if (trailerButton) {
    openMovieDetails(trailerButton.dataset.trailer);
  }
});

document.addEventListener("click", (event) => {
  const playTrailerButton = event.target.closest("[data-play-trailer]");
  if (playTrailerButton) {
    playTrailer(playTrailerButton.dataset.playTrailer);
  }

  if (event.target.closest("[data-close-modal]")) {
    closeTrailer();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && trailerModal.classList.contains("is-open")) {
    closeTrailer();
  }
});

searchInput.addEventListener("input", () => {
  const query = searchInput.value.trim();
  if (query) {
    renderSearch(query);
    document.querySelectorAll(".nav-link").forEach((link) => link.classList.remove("is-active"));
  } else {
    renderRoute();
  }
});

window.addEventListener("hashchange", () => {
  searchInput.value = "";
  renderRoute();
});

window.addEventListener("scroll", () => {
  appHeader.classList.toggle("is-scrolled", window.scrollY > 8);
}, { passive: true });

renderRoute();
