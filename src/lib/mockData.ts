export type Category = 'Popular' | 'Movies' | 'Series' | 'New Releases' | 'Action' | 'Comedy' | 'Horror' | 'Romance' | 'Anime';

export type ContentItem = {
  id: string;
  title: string;
  year: number;
  rating: string;
  duration: string;
  genre: string[];
  synopsis: string;
  coverImage?: string;
  bannerImage?: string;
  matchPercentage: number;
  type: 'movie' | 'series';
  seasons?: number;
  episodes?: number;
  videoUrl?: string;
};

export const MOCK_CONTENT: ContentItem[] = [
  {
    id: 'm1',
    title: 'Interestelar',
    year: 2014,
    rating: '10+',
    duration: '2h 49m',
    genre: ['Ficção Científica', 'Aventura', 'Drama'],
    synopsis: 'Uma equipe de exploradores viaja através de um buraco de minhoca no espaço, na tentativa de garantir a sobrevivência da humanidade.',
    coverImage: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg',
    bannerImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1280',
    matchPercentage: 99,
    type: 'movie',
    videoUrl: '/media/filmes/interestelar.mp4'
  },
  {
    id: 'm2',
    title: 'Filme Customizado 2',
    year: 2023,
    rating: '14+',
    duration: '1h 50m',
    genre: ['Suspense', 'Mistério'],
    synopsis: 'Este é o segundo filme preparado para receber seu link customizado. Altere a propriedade videoUrl para o link do seu banco.',
    coverImage: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?auto=format&fit=crop&q=80&w=500',
    bannerImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?auto=format&fit=crop&q=80&w=1280',
    matchPercentage: 95,
    type: 'movie',
    videoUrl: '' // INSIRA SEU LINK DE VÍDEO AQUI
  },
  {
    id: 'm3',
    title: 'Duna: Parte Dois',
    year: 2024,
    rating: '14+',
    duration: '2h 46m',
    genre: ['Ficção Científica', 'Aventura'],
    synopsis: 'Paul Atreides se une a Chani e aos Fremen em uma guerra de vingança contra os conspiradores que destruíram sua família.',
    coverImage: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    matchPercentage: 96,
    type: 'movie',
  },
  {
    id: 'm4',
    title: 'Oppenheimer',
    year: 2023,
    rating: '16+',
    duration: '3h 00m',
    genre: ['Biografia', 'Drama'],
    synopsis: 'A história do físico americano J. Robert Oppenheimer, seu papel no Projeto Manhattan e a criação da bomba atômica.',
    coverImage: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/neeNHeXjMF5fXoCJRsOmkNGC7q.jpg',
    matchPercentage: 94,
    type: 'movie',
  },
  {
    id: 'm5',
    title: 'Homem-Aranha: Através do Aranhaverso',
    year: 2023,
    rating: '10+',
    duration: '2h 20m',
    genre: ['Animação', 'Ação'],
    synopsis: 'Miles Morales catapulta através do Multiverso, onde encontra uma equipe de Pessoas-Aranha encarregadas de proteger sua existência.',
    coverImage: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/9xfDWXAUbFXQK585JvByT5pEAhe.jpg',
    matchPercentage: 98,
    type: 'movie',
  },
  {
    id: 'm6',
    title: 'The Batman',
    year: 2022,
    rating: '14+',
    duration: '2h 56m',
    genre: ['Ação', 'Suspense'],
    synopsis: 'O Batman atua há dois anos em Gotham, entrando nas sombras da cidade, e encontra um perigoso assassino que deixa um rastro de enigmas.',
    coverImage: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/rvtdN5XkWAfGX6xDuPL6yYS2seK.jpg',
    matchPercentage: 91,
    type: 'movie',
  },
  {
    id: 's1',
    title: 'Euphoria',
    year: 2019,
    rating: '18+',
    duration: '2 Temporadas',
    genre: ['Drama', 'Jovem Adulto'],
    synopsis: 'Um grupo de estudantes do ensino médio lida com amor, adolescência, drogas, sexo e identidade.',
    coverImage: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPaNyjtI0Pet1rSeuihRYf9KyVaV60FhaxMQ&s',
    bannerImage: 'https://www.otempo.com.br/content/dam/otempo/editorias/opiniao/luan-henrique/2026/3/euphoria-3-temporada-ganha-novo-poster-com-fotos-do-elenco-e-mensagem-impactante.webp',
    matchPercentage: 98,
    type: 'series',
    seasons: 2,
    episodes: 16,
    videoUrl: '/media/series/euphoria.mp4'
  },
  {
    id: 's2',
    title: 'The Last of Us',
    year: 2023,
    rating: '16+',
    duration: '1 Temporada',
    genre: ['Ação', 'Drama'],
    synopsis: 'Vinte anos após a destruição da civilização moderna, Joel, um sobrevivente experiente, é contratado para contrabandear uma garota para fora de uma zona de quarentena.',
    coverImage: 'https://image.tmdb.org/t/p/w500/dmo6TYuuJgaYinXBPjrgG9mB5od.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/acevLdSl5I2MK5RYAm7gwAndt1w.jpg',
    matchPercentage: 99,
    type: 'series',
    seasons: 1,
    episodes: 9,
  },
  {
    id: 's3',
    title: 'A Casa do Dragão',
    year: 2022,
    rating: '18+',
    duration: '2 Temporadas',
    genre: ['Fantasia', 'Drama'],
    synopsis: 'A história da família Targaryen, ambientada quase 200 anos antes dos eventos de Game of Thrones.',
    coverImage: 'https://image.tmdb.org/t/p/w500/7V0Ebks0GgpKvQ7QbLAIdX5dos4.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/577eXC8wFQT0eUrJcgznSiFPRmk.jpg',
    matchPercentage: 95,
    type: 'series',
    seasons: 2,
    episodes: 18,
  },
  {
    id: 's4',
    title: 'The Boys',
    year: 2019,
    rating: '18+',
    duration: '4 Temporadas',
    genre: ['Ação', 'Ficção Científica'],
    synopsis: 'Um grupo de vigilantes propõe-se a derrubar super-heróis corruptos que abusam de seus superpoderes em vez de usá-los para o bem.',
    coverImage: 'https://image.tmdb.org/t/p/w500/in1R2dDc421JxsoRWaIIAqVI2KE.jpg',
    bannerImage: 'https://image.tmdb.org/t/p/w1280/bq28ajZaoMyzEIm6REelqyqtEDZ.jpg',
    matchPercentage: 93,
    type: 'series',
    seasons: 4,
    episodes: 32,
  },
];

export const CATEGORIES: { [key in Category]: string[] } = {
  'Popular': ['m3', 's2', 's1', 'm4', 'm1'],
  'Movies': ['m1', 'm2', 'm3', 'm4', 'm5', 'm6'],
  'Series': ['s1', 's2', 's3', 's4'],
  'New Releases': ['m3', 's3', 'm1', 'm5'],
  'Action': ['m1', 'm5', 'm6', 's2', 's4'],
  'Comedy': [],
  'Horror': ['s1'],
  'Romance': [],
  'Anime': [],
};
