import imgPicaozinho from '../assets/passeio-picaozinho.jpg'
import imgCentro from '../assets/passeio-centro.jpg'
import imgSeixas from '../assets/passeio-seixas.jpg'

const basePasseios = [
  {
    id: 'catamara',
    duracao: '1h30',
    preco: 'R$ 80',
    imagem: imgPicaozinho,
    cores: ['#0E7C86', '#7FD1CC'],
    pt: { nome: 'Catamarã no Picãozinho', unidade: 'por pessoa' },
    en: { nome: 'Picãozinho Catamaran Tour', unidade: 'per person' },
    es: { nome: 'Catamarán en Picãozinho', unidade: 'por persona' },
  },
  {
    id: 'city-tour',
    duracao: '2h',
    preco: 'R$ 60',
    imagem: imgCentro,
    cores: ['#C8573F', '#FFC145'],
    pt: { nome: 'City tour no Centro Histórico', unidade: 'por pessoa' },
    en: { nome: 'Historic Center Walking Tour', unidade: 'per person' },
    es: { nome: 'City tour en el Centro Histórico', unidade: 'por persona' },
  },
  {
    id: 'nascer-do-sol',
    duracao: '1h',
    preco: 'R$ 45',
    imagem: imgSeixas,
    cores: ['#6B3A86', '#F25C54'],
    pt: { nome: 'Nascer do sol na Ponta do Seixas', unidade: 'por pessoa' },
    en: { nome: 'Sunrise at Ponta do Seixas', unidade: 'per person' },
    es: { nome: 'Amanecer en Ponta do Seixas', unidade: 'por persona' },
  },
]

export function obterPasseios(idioma = 'pt') {
  return basePasseios.map((item) => ({
    id: item.id,
    duracao: item.duracao,
    preco: item.preco,
    imagem: item.imagem,
    cores: item.cores,
    ...(item[idioma] || item.pt),
  }))
}

export const passeios = obterPasseios('pt')
