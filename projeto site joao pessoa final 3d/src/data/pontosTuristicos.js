import imagemFarol from '../assets/spot-farol.jpg'
import imagemCentro from '../assets/spot-centro.jpg'
import imagemEstacao from '../assets/spot-estacao.jpg'
import imagemSeixas from '../assets/spot-seixas.jpg'
import imagemPenha from '../assets/spot-penha.jpg'
import imagemTambau from '../assets/spot-tambau.jpg'

const basePontos = [
  {
    id: 'farol',
    bairro: 'Cabo Branco',
    imagem: imagemFarol,
    lat: -7.1483,
    lng: -34.7981,
    pt: {
      nome: 'Farol do Cabo Branco',
      categoria: 'Monumento & Mirante',
      horario: 'Acesso externo livre 24h · Mirante diurno',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real do Farol do Cabo Branco erguido sobre a falésia com vegetação ao redor',
      descricao:
        'Inaugurado em 1972 sobre a falésia do Cabo Branco, o farol possui formato triangular único no Brasil com três pontas que simbolizam a planta do sisal — uma das maiores riquezas econômicas da Paraíba. De seus 19 metros de altura no topo da falésia, avista-se toda a curvatura da orla atlântica e a Ponta do Seixas.',
      historia:
        'Projetado pelo arquiteto Pedro Abraão Dieb, tornou-se o maior símbolo visual de João Pessoa e referência náutica essencial para embarcações que navegam próximo ao extremo leste do continente.',
      destaques: ['Arquitetura triangular inspirada no sisal', 'Vista panorâmica da falésia e do mar', 'Feirinha de artesanato e mirante ao lado'],
      dica: 'Vá no fim da tarde para ver o pôr do sol iluminar a falésia ou bem cedo para acompanhar o nascer do sol.',
    },
    en: {
      nome: 'Cabo Branco Lighthouse',
      categoria: 'Monument & Lookout',
      horario: '24h outdoor access · Daytime lookout',
      entrada: 'Free admission',
      textoAlternativo: 'Real photo of Cabo Branco Lighthouse standing atop the green coastal cliff',
      descricao:
        'Inaugurated in 1972 atop the Cabo Branco cliff, this triangular lighthouse is unique in Brazil—its three wings symbolize the sisal plant, historically vital to Paraíba’s economy. Rising 19 meters above the cliffside, it offers sweeping views of the Atlantic coastline and Ponta do Seixas.',
      historia:
        'Designed by architect Pedro Abraão Dieb, it became João Pessoa’s signature postcard and an essential nautical beacon near the easternmost point of the Americas.',
      destaques: ['Unique triangular sisal-inspired design', 'Panoramic cliff and ocean views', 'Local craft stalls and scenic lookout'],
      dica: 'Visit in the late afternoon for golden light over the cliff or at dawn for the first sunrise.',
    },
    es: {
      nome: 'Faro de Cabo Branco',
      categoria: 'Monumento y Mirador',
      horario: 'Acceso exterior 24h · Mirador diurno',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real del Faro de Cabo Branco erguido sobre el acantilado con vegetación',
      descricao:
        'Inaugurado en 1972 sobre el acantilado de Cabo Branco, el faro posee una forma triangular única en Brasil con tres alas que simbolizan la planta del sisal. Desde sus 19 metros de altura en lo alto del acantilado se contempla toda la curvatura de la costa atlántica.',
      historia:
        'Diseñado por el arquitecto Pedro Abraão Dieb, se convirtió en el mayor símbolo visual de João Pessoa y referencia náutica clave en el extremo este del continente.',
      destaques: ['Arquitectura triangular inspirada en el sisal', 'Vista panorámica del acantilado y el mar', 'Feria artesanal y mirador anexo'],
      dica: 'Ve al final de la tarde para ver el atardecer sobre el acantilado o al amanecer.',
    },
  },
  {
    id: 'centro-historico',
    bairro: 'Centro',
    imagem: imagemCentro,
    lat: -7.1153,
    lng: -34.8842,
    pt: {
      nome: 'Centro Cultural São Francisco e Centro Histórico',
      categoria: 'Patrimônio Barroco (IPHAN)',
      horario: 'Terça a domingo, das 9h às 16h',
      entrada: 'Ingresso simbólico com visita guiada',
      textoAlternativo: 'Foto real do altar em talha dourada barroca do Centro Cultural São Francisco em João Pessoa',
      descricao:
        'Considerado um dos mais importantes conjuntos arquitetônicos barrocos do Brasil, reúne a Igreja de São Francisco, o Convento de Santo Antônio, o claustro com azulejos portugueses, o adro monumental e o relógio de sol esculpido em pedra calcária.',
      historia:
        'Iniciado em 1589 pelos franciscanos, o complexo atravessou séculos preservando altares revestidos em ouro, pinturas sacras no teto e detalhes da escola barroca nordestina.',
      destaques: ['Altar-mor em talha dourada', 'Claustro com painéis de azulejos portugueses', 'Cruzeiro monolítico e relógio de sol histórico'],
      dica: 'Reserve a manhã, faça a visita guiada incluída no ingresso e estenda a caminhada até a Praça Antenor Navarro e o Hotel Globo.',
    },
    en: {
      nome: 'São Francisco Cultural Center & Historic Center',
      categoria: 'Baroque Heritage (IPHAN)',
      horario: 'Tuesday to Sunday, 9:00 AM – 4:00 PM',
      entrada: 'Symbolic fee with guided tour',
      textoAlternativo: 'Real photo of the gilded baroque altar inside São Francisco Cultural Center in João Pessoa',
      descricao:
        'Regarded as one of Brazil’s most significant baroque architectural complexes, it brings together São Francisco Church, Santo Antônio Convent, a Portuguese-tiled cloister, a monumental courtyard, and a limestone sundial.',
      historia:
        'Begun in 1589 by Franciscan friars, the complex preserves gilded altars, sacred ceiling paintings, and masterpieces of Northeastern Brazilian baroque art.',
      destaques: ['Gilded wood-carved main altar', 'Cloister with Portuguese tile panels', 'Historic limestone sundial and courtyard'],
      dica: 'Set aside a morning, join the included guided tour, and continue walking to Antenor Navarro Square and Hotel Globo.',
    },
    es: {
      nome: 'Centro Cultural São Francisco y Centro Histórico',
      categoria: 'Patrimonio Barroco (IPHAN)',
      horario: 'Martes a domingo, de 9:00 a 16:00',
      entrada: 'Entrada simbólica con visita guiada',
      textoAlternativo: 'Foto real del altar barroco dorado del Centro Cultural São Francisco en João Pessoa',
      descricao:
        'Considerado uno de los conjuntos arquitectónicos barrocos más importantes de Brasil, reúne la Iglesia de São Francisco, el Convento de Santo Antônio, el claustro con azulejos portugueses y el reloj de sol esculpido en piedra caliza.',
      historia:
        'Iniciado en 1589 por los franciscanos, el complejo conserva altares revestidos en oro, pinturas sacras y detalles del barroco del nordeste brasileño.',
      destaques: ['Altar mayor en talla dorada', 'Claustro con paneles de azulejos portugueses', 'Reloj de sol histórico en piedra'],
      dica: 'Reserva la mañana, realiza la visita guiada incluida y camina luego hacia la Plaza Antenor Navarro y el Hotel Globo.',
    },
  },
  {
    id: 'estacao-cabo-branco',
    bairro: 'Altiplano Cabo Branco',
    imagem: imagemEstacao,
    lat: -7.1476,
    lng: -34.8012,
    pt: {
      nome: 'Estação Cabo Branco — Ciência, Cultura e Artes',
      categoria: 'Arquitetura & Cultura',
      horario: 'Terça a sexta das 9h às 18h · Sáb e dom das 10h às 18h',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real da Estação Cabo Branco, projeto arquitetônico curvo de Oscar Niemeyer',
      descricao:
        'Obra assinada por Oscar Niemeyer e inaugurada em 2008, a Estação destaca-se pela torre octogonal envidraçada que parece flutuar sobre um espelho d’água. O espaço abriga exposições de artes visuais, mostra científica interativa, auditório e anfiteatro ao ar livre.',
      historia:
        'Concebida para integrar ciência, arte e preservação ambiental no ponto mais oriental das Américas, tornou-se polo cultural e mirante privilegiado da cidade.',
      destaques: ['Projeto original de Oscar Niemeyer', 'Terraço panorâmico de 360 graus', 'Exposições gratuitas de arte e ciência'],
      dica: 'Suba até o terraço da torre principal no fim da tarde para apreciar a vista de 360 graus entre o mar e a mata atlântica.',
    },
    en: {
      nome: 'Cabo Branco Station — Science, Culture & Arts',
      categoria: 'Architecture & Culture',
      horario: 'Tue–Fri 9:00 AM – 6:00 PM · Sat–Sun 10:00 AM – 6:00 PM',
      entrada: 'Free admission',
      textoAlternativo: 'Real photo of Cabo Branco Station, curved architectural landmark by Oscar Niemeyer',
      descricao:
        'Designed by Oscar Niemeyer and inaugurated in 2008, the Station stands out for its glass-walled octagonal tower floating above a reflecting pool. Inside, it hosts visual arts galleries, interactive science exhibits, an auditorium, and an open-air amphitheater.',
      historia:
        'Conceived to unite science, art, and environmental education at the easternmost point of the Americas, it has become one of the city’s premier cultural hubs.',
      destaques: ['Original design by Oscar Niemeyer', '360-degree panoramic rooftop terrace', 'Free art and science exhibitions'],
      dica: 'Head up to the main tower terrace in the late afternoon for a 360-degree view of the ocean and Atlantic Forest.',
    },
    es: {
      nome: 'Estación Cabo Branco — Ciencia, Cultura y Artes',
      categoria: 'Arquitectura y Cultura',
      horario: 'Mar–vie 9:00 a 18:00 · Sáb–dom 10:00 a 18:00',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real de la Estación Cabo Branco, obra arquitectónica curva de Oscar Niemeyer',
      descricao:
        'Obra firmada por Oscar Niemeyer e inaugurada en 2008, la Estación destaca por su torre octogonal acristalada sobre un espejo de agua. Alberga exposiciones de artes visuales, muestras científicas, auditorio y anfiteatro al aire libre.',
      historia:
        'Concebida para integrar ciencia, arte y preservación ambiental en el extremo oriental de las Américas, es uno de los principales polos culturales de la ciudad.',
      destaques: ['Proyecto original de Oscar Niemeyer', 'Terraza panorámica de 360 grados', 'Exposiciones gratuitas de arte y ciencia'],
      dica: 'Sube a la terraza de la torre principal al atardecer para disfrutar de una vista de 360° entre el mar y la mata atlántica.',
    },
  },
  {
    id: 'ponta-do-seixas',
    bairro: 'Seixas',
    imagem: imagemSeixas,
    lat: -7.1489,
    lng: -34.7966,
    pt: {
      nome: 'Ponta do Seixas — Extremo Oriental das Américas',
      categoria: 'Marco Geográfico',
      horario: 'Acesso livre 24h',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real da Ponta do Seixas, o ponto mais oriental das Américas',
      descricao:
        'Localizada a apenas 700 metros do Farol do Cabo Branco, a Ponta do Seixas é o ponto geográfico mais a leste de todo o continente americano. É aqui que os primeiros raios de sol do dia tocam as Américas antes de qualquer outro lugar.',
      historia:
        'Com coordenadas 07°08’55”S e 34°47’48”O, o local possui uma rosa dos ventos monumental voltada para o Atlântico e trilhas que descem até a faixa de areia.',
      destaques: ['Ponto mais oriental das Américas', 'Primeiro nascer do sol do continente', 'Rosa dos ventos e mirante à beira da falésia'],
      dica: 'Chegue por volta das 4h50 da manhã para assistir ao espetáculo do primeiro nascer do sol das Américas sobre o mar.',
    },
    en: {
      nome: 'Ponta do Seixas — Easternmost Point of the Americas',
      categoria: 'Geographic Landmark',
      horario: '24h open access',
      entrada: 'Free admission',
      textoAlternativo: 'Real photo of Ponta do Seixas, the easternmost point of the Americas',
      descricao:
        'Located just 700 meters from Cabo Branco Lighthouse, Ponta do Seixas is the easternmost geographic point of the entire American continent, where the very first rays of sunrise touch the Americas each day.',
      historia:
        'At coordinates 07°08’55”S 34°47’48”W, the site features a monumental compass rose facing the Atlantic Ocean and coastal paths leading down to the beach.',
      destaques: ['Easternmost point of the Americas', 'First sunrise on the continent', 'Monumental compass rose overlooking the ocean'],
      dica: 'Arrive around 4:50 AM to witness the unforgettable first sunrise of the Americas over the Atlantic.',
    },
    es: {
      nome: 'Ponta do Seixas — Extremo Oriental de las Américas',
      categoria: 'Hito Geográfico',
      horario: 'Acceso libre 24h',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real de Ponta do Seixas, el punto más oriental de las Américas',
      descricao:
        'Ubicada a solo 700 metros del Faro de Cabo Branco, Ponta do Seixas es el punto geográfico más oriental de todo el continente americano, donde los primeros rayos de sol del día tocan las Américas.',
      historia:
        'Con coordenadas 07°08’55”S y 34°47’48”O, cuenta con una rosa de los vientos monumental frente al Atlántico y senderos hacia la playa.',
      destaques: ['Punto más oriental de las Américas', 'Primer amanecer del continente', 'Rosa de los vientos frente al océano'],
      dica: 'Llega alrededor de las 4:50 de la madrugada para presenciar el primer amanecer de las Américas sobre el mar.',
    },
  },
  {
    id: 'santuario-penha',
    bairro: 'Penha',
    imagem: imagemPenha,
    lat: -7.1636,
    lng: -34.7972,
    pt: {
      nome: 'Santuário e Escadaria de Nossa Senhora da Penha',
      categoria: 'Turismo Religioso & Histórico',
      horario: 'Diariamente, das 6h às 19h',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real da Escadaria colorida e Santuário de Nossa Senhora da Penha em João Pessoa',
      descricao:
        'Um dos santuários mais tradicionais do Nordeste, famoso por sua escadaria monumental de 127 degraus pintada com motivos geométricos vibrantes que conecta a praia ao alto da colina onde fica a igreja.',
      historia:
        'A devoção começou em 1763 após o navegador português Sílvio Siqueira sobreviver a uma tempestade no mar e erguer uma capela em agradecimento à padroeira.',
      destaques: ['Escadaria artística de 127 degraus', 'Vista elevada da Praia da Penha', 'Palco da tradicional Romaria da Penha'],
      dica: 'Suba os 127 degraus com calma para admirar os detalhes coloridos da escadaria e a brisa do mar no mirante da igreja.',
    },
    en: {
      nome: 'Our Lady of Penha Sanctuary & Stairway',
      categoria: 'Religious & Historic Tourism',
      horario: 'Daily, 6:00 AM – 7:00 PM',
      entrada: 'Free admission',
      textoAlternativo: 'Real photo of the colorful stairway and Sanctuary of Our Lady of Penha in João Pessoa',
      descricao:
        'One of Northeast Brazil’s most cherished sanctuaries, famous for its monumental 127-step stairway painted in vibrant geometric patterns linking the beachfront to the hilltop church.',
      historia:
        'Devotion dates back to 1763, when Portuguese navigator Sílvio Siqueira survived a fierce sea storm and built a chapel in gratitude.',
      destaques: ['Artistic 127-step geometric stairway', 'Elevated views over Penha Beach', 'Historic pilgrimage landmark'],
      dica: 'Climb the 127 steps leisurely to take in the colorful stair artwork and ocean breeze from the church courtyard.',
    },
    es: {
      nome: 'Santuario y Escalinata de Nuestra Señora de la Penha',
      categoria: 'Turismo Religioso e Histórico',
      horario: 'Diariamente, de 6:00 a 19:00',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real de la escalinata colorida y Santuario de Nuestra Señora de la Penha en João Pessoa',
      descricao:
        'Uno de los santuarios más tradicionales del nordeste brasileño, famoso por su escalinata monumental de 127 peldaños pintada con diseños geométricos vibrantes que une la playa con la iglesia en lo alto.',
      historia:
        'La devoción comenzó en 1763 cuando el navegante portugués Sílvio Siqueira sobrevivió a una tormenta en el mar y construyó una capilla en agradecimiento.',
      destaques: ['Escalinata artística de 127 peldaños', 'Vista elevada de la Playa de la Penha', 'Sede de la tradicional Romería de la Penha'],
      dica: 'Sube los 127 peldaños con calma para apreciar el arte colorido de la escalinata y la brisa marina desde lo alto.',
    },
  },
  {
    id: 'orla-tambau',
    bairro: 'Tambaú',
    imagem: imagemTambau,
    lat: -7.1189,
    lng: -34.8232,
    pt: {
      nome: 'Orla de Tambaú e Busto de Tamandaré',
      categoria: 'Orla & Vida Cultural',
      horario: 'Acesso livre 24h · Feirinha das 16h às 22h',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real da Orla de Tambaú com calçadão, coqueiros e mar azul em João Pessoa',
      descricao:
        'Coração turístico da orla pessoense, reúne o calçadão fechado para caminhadas matinais, o monumento Busto de Tamandaré, o tradicional Hotel Tambaú de arquitetura circular e os mercados de artesanato paraibano.',
      historia:
        'Projetado pelo arquiteto Sérgio Bernardes nos anos 1970, o Hotel Tambaú integrado à paisagem da areia transformou o bairro no principal ponto de encontro cultural e gastronômico da capital.',
      destaques: ['Calçadão com trânsito fechado das 5h às 8h', 'Feirinha de Artesanato e Mercado Paraibano', 'Ponto de saída para Picãozinho'],
      dica: 'Caminhe pelo calçadão ao amanhecer quando a avenida fica exclusiva para pedestres e ciclistas, ou visite a feirinha à noite.',
    },
    en: {
      nome: 'Tambaú Waterfront & Tamandaré Square',
      categoria: 'Waterfront & Cultural Life',
      horario: '24h access · Craft market 4:00 PM – 10:00 PM',
      entrada: 'Free admission',
      textoAlternativo: 'Real photo of Tambaú Waterfront with promenade, coconut trees, and blue sea in João Pessoa',
      descricao:
        'The vibrant heart of João Pessoa’s coastline, bringing together the scenic promenade, Tamandaré Square, the circular landmark Hotel Tambaú, and lively regional handicraft markets.',
      historia:
        'Designed by modernist architect Sérgio Bernardes in the 1970s, the circular Hotel Tambaú blended directly into the shoreline and anchored the city’s main cultural and dining hub.',
      destaques: ['Car-free morning promenade (5 AM – 8 AM)', 'Paraíba Handicraft Markets', 'Departure point for Picãozinho reef pools'],
      dica: 'Stroll the beachfront avenue at sunrise when it closes to cars, or explore the local craft fairs in the evening.',
    },
    es: {
      nome: 'Paseo Marítimo de Tambaú y Busto de Tamandaré',
      categoria: 'Costa y Vida Cultural',
      horario: 'Acceso libre 24h · Feria artesanal de 16:00 a 22:00',
      entrada: 'Gratuita',
      textoAlternativo: 'Foto real de la costa de Tambaú con paseo marítimo, cocoteros y mar azul en João Pessoa',
      descricao:
        'Corazón turístico de la costa de João Pessoa, reúne el paseo marítimo peatonal, el monumento Busto de Tamandaré, el icónico Hotel Tambaú de diseño circular y los mercados de artesanía paraibana.',
      historia:
        'Diseñado por el arquitecto Sérgio Bernardes en los años 1970, el Hotel Tambaú integrado a la playa consolidó el barrio como el principal punto cultural y gastronómico de la capital.',
      destaques: ['Avenida peatonal de 5:00 a 8:00 de la mañana', 'Feria de Artesanía y Mercado Paraibano', 'Salida de paseos hacia Picãozinho'],
      dica: 'Camina por la costanera al amanecer cuando se cierra al tránsito vehicular, o visita las ferias de artesanía por la noche.',
    },
  },
]

export function obterPontosTuristicos(idioma = 'pt') {
  return basePontos.map((item) => ({
    id: item.id,
    bairro: item.bairro,
    imagem: item.imagem,
    lat: item.lat,
    lng: item.lng,
    ...(item[idioma] || item.pt),
  }))
}

export const pontosTuristicos = obterPontosTuristicos('pt')
