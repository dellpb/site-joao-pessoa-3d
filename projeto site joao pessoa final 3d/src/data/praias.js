import imgTambau from '../assets/praia-tambau.jpg'
import imgCaboBranco from '../assets/praia-cabo-branco.jpg'
import imgPicaozinho from '../assets/praia-picaozinho.jpg'
import imgSeixas from '../assets/praia-seixas.jpg'
import imgBessa from '../assets/praia-bessa.jpg'
import imgPenha from '../assets/praia-penha.jpg'

export const tiposPorIdioma = {
  pt: ['Urbana', 'Falésia', 'Piscinas naturais', 'Águas calmas'],
  en: ['Urban', 'Cliffside', 'Natural pools', 'Calm waters'],
  es: ['Urbana', 'Acantilado', 'Piscinas naturales', 'Aguas tranquilas'],
}

export const tiposDePraia = tiposPorIdioma.pt

const basePraias = [
  {
    id: 'tambau',
    bairro: 'Tambaú',
    imagem: imgTambau,
    lat: -7.1189,
    lng: -34.8232,
    cores: ['#1A8F9A', '#7FD1CC'],
    pt: {
      nome: 'Tambaú',
      tipo: 'Urbana',
      textoAlternativo: 'Foto real da orla da Praia de Tambaú e seu calçadão à beira-mar',
      descricao:
        'A orla mais movimentada da cidade, com calçadão, quiosques, restaurantes e a feira de artesanato. Fica ao lado do Hotel Tambaú, de formato circular.',
      destaque: 'Calçadão para caminhar ao fim da tarde',
    },
    en: {
      nome: 'Tambaú',
      tipo: 'Urban',
      textoAlternativo: 'Real photo of Tambaú Beach waterfront and seaside boardwalk',
      descricao:
        'The liveliest beachfront in the city, featuring a boardwalk, kiosks, restaurants, and the handicraft market right next to the iconic circular Hotel Tambaú.',
      destaque: 'Seaside boardwalk for late-afternoon strolls',
    },
    es: {
      nome: 'Tambaú',
      tipo: 'Urbana',
      textoAlternativo: 'Foto real de la costa de la Playa de Tambaú y su paseo marítimo',
      descricao:
        'La costa más animada de la ciudad, con paseo marítimo, quioscos, restaurantes y la feria de artesanía junto al icónico Hotel Tambaú de forma circular.',
      destaque: 'Paseo marítimo para caminar al atardecer',
    },
  },
  {
    id: 'cabo-branco',
    bairro: 'Cabo Branco',
    imagem: imgCaboBranco,
    lat: -7.1362,
    lng: -34.8154,
    cores: ['#F25C54', '#FFC145'],
    pt: {
      nome: 'Cabo Branco',
      tipo: 'Falésia',
      textoAlternativo: 'Foto real da Praia do Cabo Branco com vista para a orla e falésia',
      descricao:
        'Praia de mar aberto aos pés da falésia, onde fica o Farol do Cabo Branco. Boa para caminhar na areia larga e ver o pôr do sol no alto do mirante.',
      destaque: 'Falésia e farol logo ao lado',
    },
    en: {
      nome: 'Cabo Branco',
      tipo: 'Cliffside',
      textoAlternativo: 'Real photo of Cabo Branco Beach overlooking the coastline and cliff',
      descricao:
        'Open-sea beach at the foot of the cliff where the Cabo Branco Lighthouse stands. Great for walking on wide sands and watching sunset from the lookout.',
      destaque: 'Coastal cliff and lighthouse right beside it',
    },
    es: {
      nome: 'Cabo Branco',
      tipo: 'Acantilado',
      textoAlternativo: 'Foto real de la Playa de Cabo Branco con vista a la costa y el acantilado',
      descricao:
        'Playa de mar abierto al pie del acantilado donde se alza el Faro de Cabo Branco. Ideal para caminar por la arena amplia y ver el atardecer en el mirador.',
      destaque: 'Acantilado y faro justo al lado',
    },
  },
  {
    id: 'picaozinho',
    bairro: 'Entre Tambaú e Cabo Branco',
    imagem: imgPicaozinho,
    lat: -7.1174,
    lng: -34.8118,
    cores: ['#0E7C86', '#BFE9E4'],
    pt: {
      nome: 'Picãozinho',
      tipo: 'Piscinas naturais',
      textoAlternativo: 'Foto real das piscinas naturais de Picãozinho com águas cristalinas e embarcações',
      descricao:
        'Na maré baixa, os recifes formam piscinas naturais de água morna e transparente. Os passeios de jangada e catamarã saem da própria praia.',
      destaque: 'Piscinas naturais na maré baixa',
    },
    en: {
      nome: 'Picãozinho',
      tipo: 'Natural pools',
      textoAlternativo: 'Real photo of Picãozinho natural reef pools with crystal-clear waters and boats',
      descricao:
        'At low tide, coral reefs form warm, crystal-clear natural pools. Jangada rafts and catamarans depart directly from the shoreline.',
      destaque: 'Crystal-clear natural pools at low tide',
    },
    es: {
      nome: 'Picãozinho',
      tipo: 'Piscinas naturales',
      textoAlternativo: 'Foto real de las piscinas naturales de Picãozinho con aguas cristalinas y embarcaciones',
      descricao:
        'En marea baja, los arrecifes forman piscinas naturales de agua tibia y transparente. Los paseos en jangada y catamarán salen desde la misma playa.',
      destaque: 'Piscinas naturales en marea baja',
    },
  },
  {
    id: 'seixas',
    bairro: 'Seixas',
    imagem: imgSeixas,
    lat: -7.1489,
    lng: -34.7966,
    cores: ['#6B3A86', '#FFB703'],
    pt: {
      nome: 'Ponta do Seixas',
      tipo: 'Falésia',
      textoAlternativo: 'Foto real da Ponta do Seixas, ponto mais oriental das Américas',
      descricao:
        'O ponto mais oriental das Américas. Há um marco no alto da falésia e muita gente chega de madrugada para ver o primeiro nascer do sol do continente.',
      destaque: 'Primeiro nascer do sol das Américas',
    },
    en: {
      nome: 'Ponta do Seixas',
      tipo: 'Cliffside',
      textoAlternativo: 'Real photo of Ponta do Seixas, the easternmost point of the Americas',
      descricao:
        'The easternmost point of the Americas. A monument stands atop the cliff where visitors gather before dawn to witness the continent’s very first sunrise.',
      destaque: 'First sunrise in the Americas',
    },
    es: {
      nome: 'Ponta do Seixas',
      tipo: 'Acantilado',
      textoAlternativo: 'Foto real de Ponta do Seixas, el punto más oriental de las Américas',
      descricao:
        'El punto más oriental de las Américas. Hay un hito en lo alto del acantilado y muchos visitantes llegan de madrugada para ver el primer amanecer del continente.',
      destaque: 'Primer amanecer de las Américas',
    },
  },
  {
    id: 'bessa',
    bairro: 'Bessa',
    imagem: imgBessa,
    lat: -7.0715,
    lng: -34.8358,
    cores: ['#2E7D4F', '#9ED8B0'],
    pt: {
      nome: 'Bessa',
      tipo: 'Águas calmas',
      textoAlternativo: 'Foto real da Praia do Bessa com coqueirais e mar tranquilo',
      descricao:
        'Orla extensa e arborizada, com coqueiros e mar mais tranquilo. É uma boa opção para quem quer sair do agito de Tambaú.',
      destaque: 'Coqueirais e mar tranquilo',
    },
    en: {
      nome: 'Bessa',
      tipo: 'Calm waters',
      textoAlternativo: 'Real photo of Bessa Beach with coconut groves and calm sea',
      descricao:
        'A long, tree-lined shoreline with coconut palms and gentle waves—ideal for travelers seeking a quieter alternative to bustling Tambaú.',
      destaque: 'Coconut groves and calm waters',
    },
    es: {
      nome: 'Bessa',
      tipo: 'Aguas tranquilas',
      textoAlternativo: 'Foto real de la Playa de Bessa con cocoteros y mar tranquilo',
      descricao:
        'Costa extensa y arbolada, con cocoteros y mar tranquilo. Es una excelente opción para quienes buscan salir del movimiento de Tambaú.',
      destaque: 'Cocoteros y mar tranquilo',
    },
  },
  {
    id: 'penha',
    bairro: 'Penha',
    imagem: imgPenha,
    lat: -7.1636,
    lng: -34.7972,
    cores: ['#073B4C', '#4FB0B8'],
    pt: {
      nome: 'Penha',
      tipo: 'Águas calmas',
      textoAlternativo: 'Foto real da Praia da Penha no litoral sul de João Pessoa',
      descricao:
        'No litoral sul da cidade, é uma praia de ambiente familiar e mais reservada, com a Igreja de Nossa Senhora da Penha na região.',
      destaque: 'Ambiente familiar e tranquilo',
    },
    en: {
      nome: 'Penha',
      tipo: 'Calm waters',
      textoAlternativo: 'Real photo of Penha Beach on the southern coast of João Pessoa',
      descricao:
        'Located on the southern coast, this family-friendly and secluded beach sits right beside the historic Church of Nossa Senhora da Penha.',
      destaque: 'Peaceful, family-friendly atmosphere',
    },
    es: {
      nome: 'Penha',
      tipo: 'Aguas tranquilas',
      textoAlternativo: 'Foto real de la Playa de Penha en el litoral sur de João Pessoa',
      descricao:
        'En el litoral sur de la ciudad, es una playa de ambiente familiar y más reservada, junto a la Iglesia de Nossa Senhora da Penha.',
      destaque: 'Ambiente familiar y tranquilo',
    },
  },
]

export function obterPraias(idioma = 'pt') {
  return basePraias.map((item) => ({
    id: item.id,
    bairro: item.bairro,
    imagem: item.imagem,
    lat: item.lat,
    lng: item.lng,
    cores: item.cores,
    ...(item[idioma] || item.pt),
  }))
}

export const praias = obterPraias('pt')
