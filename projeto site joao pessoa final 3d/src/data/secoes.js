import imagemNoite from '../assets/joao-pessoa-noite.jpg'
import imagemPerspectiva from '../assets/orla-perspectiva.jpg'
import fotoOrlaTambau from '../assets/hero-joao-pessoa.jpg'
import fotoPicaozinho from '../assets/praia-picaozinho.jpg'
import fotoPontaSeixas from '../assets/praia-seixas.jpg'
import fotoFarol from '../assets/spot-farol.jpg'
import fotoEstacao from '../assets/spot-estacao.jpg'

export const secoesPorIdioma = {
  pt: {
    tilt: {
      titulo: 'A cidade em perspectiva',
      texto: 'Passe o mouse sobre a imagem e incline a vista da orla.',
      imagem: imagemPerspectiva,
      textoAlternativo: 'Foto real do letreiro turístico de João Pessoa na Orla de Tambaú ao entardecer',
    },
    video: {
      legenda: 'Role a página para expandir a vista real da orla',
      cenas: [
        {
          imagem: fotoOrlaTambau,
          titulo: 'Orla de Tambaú',
          subtitulo: 'Calçadão, coqueiros e o mar verde de João Pessoa',
        },
        {
          imagem: fotoPicaozinho,
          titulo: 'Piscinas Naturais de Picãozinho',
          subtitulo: 'Águas cristalinas e recifes de corais na maré baixa',
        },
        {
          imagem: fotoPontaSeixas,
          titulo: 'Ponta do Seixas',
          subtitulo: 'O ponto mais oriental das Américas onde o sol nasce primeiro',
        },
        {
          imagem: fotoFarol,
          titulo: 'Farol do Cabo Branco',
          subtitulo: 'Cartão-postal erguido no alto da falésia com vista panorâmica',
        },
        {
          imagem: fotoEstacao,
          titulo: 'Estação Cabo Branco',
          subtitulo: 'Arquitetura moderna de Oscar Niemeyer voltada para o oceano',
        },
      ],
    },
    passeios: {
      titulo: 'Passeios para fazer na cidade',
      texto: 'Valores de exemplo, apenas para ilustrar o layout.',
    },
    revelacao: {
      titulo: 'E quando o sol se põe?',
      texto: 'A orla de João Pessoa iluminada ao entardecer e à noite, com o calçadão movimentado à beira-mar.',
      imagemNoite,
      textoAlternativoNoite: 'Foto real da orla de João Pessoa iluminada à noite',
    },
    diagonal: {
      titulo: 'Destaques da orla',
      texto: 'Role a página e acompanhe as praias na diagonal.',
    },
    farol: {
      titulo: 'Gire o Farol do Cabo Branco',
      texto: 'Arraste para girar e use a rolagem para aproximar. Modelo detalhado em estilo Cyberpunk 3D.',
    },
  },
  en: {
    tilt: {
      titulo: 'The city in perspective',
      texto: 'Hover or touch over the photo to tilt the coastline view in 3D.',
      imagem: imagemPerspectiva,
      textoAlternativo: 'Real photo of the João Pessoa landmark sign on Tambaú Waterfront at dusk',
    },
    video: {
      legenda: 'Scroll down to expand the real coastline view',
      cenas: [
        {
          imagem: fotoOrlaTambau,
          titulo: 'Tambaú Waterfront',
          subtitulo: 'Boardwalk, coconut palms, and the turquoise sea of João Pessoa',
        },
        {
          imagem: fotoPicaozinho,
          titulo: 'Picãozinho Natural Pools',
          subtitulo: 'Crystal-clear waters and coral reefs at low tide',
        },
        {
          imagem: fotoPontaSeixas,
          titulo: 'Ponta do Seixas',
          subtitulo: 'The easternmost point of the Americas where the sun rises first',
        },
        {
          imagem: fotoFarol,
          titulo: 'Cabo Branco Lighthouse',
          subtitulo: 'Iconic postcard landmark atop the coastal cliff',
        },
        {
          imagem: fotoEstacao,
          titulo: 'Cabo Branco Station',
          subtitulo: 'Modernist architecture by Oscar Niemeyer facing the Atlantic',
        },
      ],
    },
    passeios: {
      titulo: 'Tours around the city',
      texto: 'Sample prices used only to illustrate the glassmorphism layout.',
    },
    revelacao: {
      titulo: 'And when the sun goes down?',
      texto: 'João Pessoa’s coastline lit up after sunset, with its lively beachfront promenade.',
      imagemNoite,
      textoAlternativoNoite: 'Real photo of João Pessoa coastline lit up at night',
    },
    diagonal: {
      titulo: 'Coastline highlights',
      texto: 'Scroll the page to follow the beaches diagonally.',
    },
    farol: {
      titulo: 'Rotate the Cabo Branco Lighthouse',
      texto: 'Drag to rotate and scroll to zoom. Detailed Cyberpunk 3D interactive model.',
    },
  },
  es: {
    tilt: {
      titulo: 'La ciudad en perspectiva',
      texto: 'Pasa el cursor o desliza sobre la foto para inclinar la vista de la costa.',
      imagem: imagemPerspectiva,
      textoAlternativo: 'Foto real del cartel turístico de João Pessoa en la costa de Tambaú al atardecer',
    },
    video: {
      legenda: 'Desplaza la página para expandir la vista real de la costa',
      cenas: [
        {
          imagem: fotoOrlaTambau,
          titulo: 'Costa de Tambaú',
          subtitulo: 'Paseo marítimo, cocoteros y el mar verde de João Pessoa',
        },
        {
          imagem: fotoPicaozinho,
          titulo: 'Piscinas Naturales de Picãozinho',
          subtitulo: 'Aguas cristalinas y arrecifes de coral en marea baja',
        },
        {
          imagem: fotoPontaSeixas,
          titulo: 'Ponta do Seixas',
          subtitulo: 'El punto más oriental de las Américas donde el sol nace primero',
        },
        {
          imagem: fotoFarol,
          titulo: 'Faro de Cabo Branco',
          subtitulo: 'Postal icónica en lo alto del acantilado con vista panorámica',
        },
        {
          imagem: fotoEstacao,
          titulo: 'Estación Cabo Branco',
          subtitulo: 'Arquitectura moderna de Oscar Niemeyer frente al océano',
        },
      ],
    },
    passeios: {
      titulo: 'Paseos para hacer en la ciudad',
      texto: 'Valores de ejemplo, solo para ilustrar el diseño.',
    },
    revelacao: {
      titulo: '¿Y cuando se pone el sol?',
      texto: 'La costa de João Pessoa iluminada al caer la noche, con su paseo marítimo junto al mar.',
      imagemNoite,
      textoAlternativoNoite: 'Foto real de la costa de João Pessoa iluminada de noche',
    },
    diagonal: {
      titulo: 'Destacados de la costa',
      texto: 'Desplaza la página y acompaña las playas en diagonal.',
    },
    farol: {
      titulo: 'Gira el Faro de Cabo Branco',
      texto: 'Arrastra para girar y usa el desplazamiento para acercar. Modelo detallado en estilo Cyberpunk 3D.',
    },
  },
}

export const secoes = secoesPorIdioma.pt
