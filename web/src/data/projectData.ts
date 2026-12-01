export type GalleryImage = {
  src: string;
  alt: string;
  title: string;
  description: string;
  shape: 'wide' | 'portrait' | 'square';
};

export const project = {
  name: 'Tomagoshi ESP32',
  repository: 'https://github.com/NanSP/tomagoshi_ESP32',
  firmware: 'https://github.com/NanSP/tomagoshi_ESP32/blob/main/v1_tomagoshi_code/v3_tomagoshi/v3_tomagoshi.ino',
  heroImage: '/images/tomagoshi_v5.png',
  heroAlt: 'Dois protótipos do Tomagoshi, um vermelho e outro escuro, com olhos iluminados no display',
};

export const highlights = [
  {
    title: 'Um rosto que responde',
    description: 'Os olhos se movimentam e o mascote muda de expressão conforme seu estado: sono, alegria, tristeza ou doença.',
  },
  {
    title: 'Cuidado em tempo real',
    description: 'Energia, felicidade e saciedade aparecem na tela. Alimentar, dormir e curar são ações do menu principal.',
  },
  {
    title: 'Três formas de brincar',
    description: 'Pulo, Nave e Carro têm pontuação e recordes próprios, guardados junto com o estado do mascote.',
  },
];

export const gallery: GalleryImage[] = [
  {
    src: '/images/tomagoshi_v5.jpg',
    alt: 'Protótipos vermelho e escuro com os olhos acesos nas telas',
    title: 'Dois rostos, uma ideia',
    description: 'Protótipos recentes com a interface de olhos no display.',
    shape: 'portrait',
  },
  {
    src: '/images/tomagoshi_v5_2.jpg',
    alt: 'Três protótipos de Tomagoshi, com o exemplar escuro mostrando a animação de sono',
    title: 'Estados do mascote',
    description: 'Três unidades com expressões e barras de atributos visíveis.',
    shape: 'wide',
  },
  {
    src: '/images/tomagoshi_versions.jpg',
    alt: 'Três versões de carcaça impressa em verde, cinza e branco',
    title: 'Evolução da carcaça',
    description: 'Variações de forma e abertura frontal feitas para o corpo do robô.',
    shape: 'wide',
  },
  {
    src: '/images/v5.png',
    alt: 'Carcaça preta do Tomagoshi com display apagado e botões laterais',
    title: 'Corpo em preto',
    description: 'Uma das versões físicas fotografadas antes da interface aparecer na tela.',
    shape: 'square',
  },
  {
    src: '/images/tomagoshi_body_v4.jpg',
    alt: 'Modelo digital de uma carcaça vermelha do Tomagoshi visto em perspectiva',
    title: 'Estudo digital',
    description: 'Modelo do corpo v4 usado no desenvolvimento da peça.',
    shape: 'square',
  },
  {
    src: '/images/tomagoshi_batteries.jpg',
    alt: 'Suportes de pilhas e fios fotografados sobre uma mesa',
    title: 'Alimentação em estudo',
    description: 'Componentes de alimentação registrados durante o desenvolvimento.',
    shape: 'wide',
  },
];

export const games = [
  { name: 'Pulo', detail: 'Salte para evitar obstáculos.' },
  { name: 'Nave', detail: 'Mova a nave; os disparos são automáticos.' },
  { name: 'Carro', detail: 'Desvie do tráfego e colete moedas.' },
];

export const hardware = [
  { label: 'Controle', value: 'ESP32' },
  { label: 'Tela', value: 'ST7735 · 160 × 128 px em paisagem' },
  { label: 'Interação', value: '2 botões físicos + buzzer' },
  { label: 'Memória', value: 'EEPROM para atributos e recordes' },
];

export const videos = [
  {
    title: 'Funcionalidades · vídeo 01',
    src: '/videos/tomagoshi_v5_funcs.mp4',
    poster: '/images/tomagoshi_v5.jpg',
  },
  {
    title: 'Funcionalidades · vídeo 02',
    src: '/videos/tomagoshi_v5_funcs2.mp4',
    poster: '/images/tomagoshi_v5_2.jpg',
  },
  {
    title: 'Funcionalidades · vídeo 03',
    src: '/videos/tomagoshi_v5_funcs3.mp4',
    poster: '/images/v5.png',
  },
];
