import imagemPrincipal from '../assets/hero-joao-pessoa.jpg'

export const cidadePorIdioma = {
  pt: {
    nome: 'João Pessoa',
    apelido: 'Onde o sol nasce primeiro',
    imagem: imagemPrincipal,
    textoAlternativo:
      'Vista real da orla de João Pessoa com coqueiros, faixa de areia e mar iluminado pelo sol',
    descricao: [
      'João Pessoa é a capital da Paraíba e fica no ponto mais a leste do Brasil continental. Na Ponta do Seixas, o sol chega antes do que em qualquer outro lugar das Américas.',
      'A cidade combina mais de 20 quilômetros de orla com um centro histórico de igrejas barrocas, praças arborizadas e muita área verde dentro da malha urbana.',
      'Para quem visita, o roteiro cabe em poucos dias: manhã na praia, tarde no Centro Histórico e fim de tarde olhando o mar da falésia.',
    ],
    fatos: [
      { rotulo: 'Fundação', valor: '5 de agosto de 1585' },
      { rotulo: 'Habitantes', valor: 'cerca de 830 mil (Censo 2022)' },
      { rotulo: 'Marco geográfico', valor: 'Ponta do Seixas, extremo leste das Américas' },
    ],
  },
  en: {
    nome: 'João Pessoa',
    apelido: 'Where the sun rises first',
    imagem: imagemPrincipal,
    textoAlternativo:
      'Real view of João Pessoa coastline with coconut palms, sandy beach, and sunlit sea',
    descricao: [
      'João Pessoa is the capital of Paraíba and sits at the easternmost point of continental Brazil. At Ponta do Seixas, the sun rises earlier than anywhere else in the Americas.',
      'The city blends over 20 kilometers of beaches with a historic center full of baroque churches, tree-lined squares, and abundant urban greenery.',
      'For visitors, the itinerary fits comfortably into a few days: morning at the beach, afternoon in the Historic Center, and sunset overlooking the ocean from the cliffs.',
    ],
    fatos: [
      { rotulo: 'Founded', valor: 'August 5, 1585' },
      { rotulo: 'Population', valor: 'approx. 830,000 (2022 Census)' },
      { rotulo: 'Geographic landmark', valor: 'Ponta do Seixas, easternmost point of the Americas' },
    ],
  },
  es: {
    nome: 'João Pessoa',
    apelido: 'Donde el sol nace primero',
    imagem: imagemPrincipal,
    textoAlternativo:
      'Vista real de la costa de João Pessoa con cocoteros, franja de arena y mar iluminado por el sol',
    descricao: [
      'João Pessoa es la capital de Paraíba y está ubicada en el punto más oriental del Brasil continental. En Ponta do Seixas, el sol sale antes que en cualquier otro lugar de las Américas.',
      'La ciudad combina más de 20 kilómetros de costa con un centro histórico de iglesias barrocas, plazas arboladas y abundante vegetación urbana.',
      'Para quienes la visitan, el recorrido se disfruta en pocos días: mañana en la playa, tarde en el Centro Histórico y atardecer mirando el mar desde el acantilado.',
    ],
    fatos: [
      { rotulo: 'Fundación', valor: '5 de agosto de 1585' },
      { rotulo: 'Habitantes', valor: 'cerca de 830 mil (Censo 2022)' },
      { rotulo: 'Hito geográfico', valor: 'Ponta do Seixas, extremo este de las Américas' },
    ],
  },
}

export const cidade = cidadePorIdioma.pt
