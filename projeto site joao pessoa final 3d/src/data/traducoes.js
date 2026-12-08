export const traducoes = {
  pt: {
    nav: {
      inicio: 'Início',
      praias: 'Praias',
      pontos: 'Pontos turísticos',
      abrirMenu: 'Abrir menu',
      fecharMenu: 'Fechar menu',
    },
    tema: {
      paraEscuro: 'Ativar tema escuro',
      paraClaro: 'Ativar tema claro',
      claro: 'Claro',
      escuro: 'Escuro',
    },
    idiomaLabel: 'Idioma',
    home: {
      verPraias: 'Ver praias',
      verPontos: 'Ver pontos turísticos',
      tituloLeitura: 'Uma capital entre o mar e o verde',
      ariaFatos: 'Dados da cidade',
    },
    praias: {
      titulo: 'Praias de João Pessoa',
      descricao:
        'Seis praias para escolher o seu tipo de dia: agito de orla, falésia, piscina natural ou mar calmo.',
      buscarLabel: 'Buscar praia',
      buscarPlaceholder: 'Buscar praia ou bairro',
      filtrarTipo: 'Filtrar por tipo de praia',
      todas: 'Todas',
      soFavoritas: 'Mostrar só as favoritas',
      contagem: (visiveis, total) => `${visiveis} de ${total} praias`,
      favoritasCount: (n) => ` · ${n} favorita(s)`,
      vazio: 'Nenhuma praia encontrada. Limpe a busca ou escolha outro tipo.',
      favoritar: (nome) => `Favoritar ${nome}`,
      desfavoritar: (nome) => `Remover ${nome} das favoritas`,
    },
    pontos: {
      titulo: 'Pontos turísticos urbanos',
      descricao:
        'Seis atrações icônicas de João Pessoa com história, horários de visitação, arquitetura, marcos geográficos e dicas locais.',
      carregando3d: 'Carregando o modelo 3D...',
    },
    mapa: {
      titulo: 'Mapa interativo de João Pessoa',
      subtitulo:
        'Selecione uma praia ou ponto turístico abaixo para localizar diretamente no mapa da capital paraibana.',
      abrirGoogleMaps: 'Abrir no Google Maps',
      todos: 'Visão geral da orla',
      categoriaPraia: 'Praia',
      categoriaPonto: 'Ponto turístico',
    },
    naoEncontrada: {
      titulo: 'Página não encontrada',
      texto: 'O endereço que você abriu não existe neste site.',
      voltar: 'Voltar para o início',
    },
    rodape:
      'João Pessoa, Paraíba. Projeto da disciplina de Front-end Frameworks feito com React e Vite.',
  },
  en: {
    nav: {
      inicio: 'Home',
      praias: 'Beaches',
      pontos: 'Landmarks',
      abrirMenu: 'Open menu',
      fecharMenu: 'Close menu',
    },
    tema: {
      paraEscuro: 'Switch to dark theme',
      paraClaro: 'Switch to light theme',
      claro: 'Light',
      escuro: 'Dark',
    },
    idiomaLabel: 'Language',
    home: {
      verPraias: 'Explore beaches',
      verPontos: 'Explore landmarks',
      tituloLeitura: 'A capital between the ocean and lush greenery',
      ariaFatos: 'City facts',
    },
    praias: {
      titulo: 'Beaches of João Pessoa',
      descricao:
        'Six beaches to match your mood: lively boardwalks, coastal cliffs, natural reef pools, or calm waters.',
      buscarLabel: 'Search beach',
      buscarPlaceholder: 'Search beach or neighborhood',
      filtrarTipo: 'Filter by beach type',
      todas: 'All',
      soFavoritas: 'Favorites only',
      contagem: (visiveis, total) => `${visiveis} of ${total} beaches`,
      favoritasCount: (n) => ` · ${n} favorite(s)`,
      vazio: 'No beaches found. Clear the search or choose another type.',
      favoritar: (nome) => `Add ${nome} to favorites`,
      desfavoritar: (nome) => `Remove ${nome} from favorites`,
    },
    pontos: {
      titulo: 'Urban Landmarks',
      descricao:
        'Six iconic landmarks in João Pessoa featuring history, visiting hours, architecture, geographic milestones, and insider tips.',
      carregando3d: 'Loading 3D model...',
    },
    mapa: {
      titulo: 'Interactive Map of João Pessoa',
      subtitulo:
        'Select a beach or landmark below to pinpoint it directly on the map of João Pessoa.',
      abrirGoogleMaps: 'Open in Google Maps',
      todos: 'Coastline overview',
      categoriaPraia: 'Beach',
      categoriaPonto: 'Landmark',
    },
    naoEncontrada: {
      titulo: 'Page not found',
      texto: 'The address you opened does not exist on this site.',
      voltar: 'Back to home',
    },
    rodape:
      'João Pessoa, Paraíba. Front-end Frameworks course project built with React and Vite.',
  },
  es: {
    nav: {
      inicio: 'Inicio',
      praias: 'Playas',
      pontos: 'Puntos turísticos',
      abrirMenu: 'Abrir menú',
      fecharMenu: 'Cerrar menú',
    },
    tema: {
      paraEscuro: 'Activar tema oscuro',
      paraClaro: 'Activar tema claro',
      claro: 'Claro',
      escuro: 'Oscuro',
    },
    idiomaLabel: 'Idioma',
    home: {
      verPraias: 'Ver playas',
      verPontos: 'Ver puntos turísticos',
      tituloLeitura: 'Una capital entre el mar y el verde',
      ariaFatos: 'Datos de la ciudad',
    },
    praias: {
      titulo: 'Playas de João Pessoa',
      descricao:
        'Seis playas para elegir tu tipo de día: paseo marítimo animado, acantilados, piscinas naturales o mar tranquilo.',
      buscarLabel: 'Buscar playa',
      buscarPlaceholder: 'Buscar playa o barrio',
      filtrarTipo: 'Filtrar por tipo de playa',
      todas: 'Todas',
      soFavoritas: 'Mostrar solo favoritas',
      contagem: (visiveis, total) => `${visiveis} de ${total} playas`,
      favoritasCount: (n) => ` · ${n} favorita(s)`,
      vazio: 'No se encontró ninguna playa. Limpia la búsqueda o elige otro tipo.',
      favoritar: (nome) => `Añadir ${nome} a favoritas`,
      desfavoritar: (nome) => `Quitar ${nome} de favoritas`,
    },
    pontos: {
      titulo: 'Puntos turísticos urbanos',
      descricao:
        'Seis atracciones emblemáticas de João Pessoa con historia, horarios de visita, arquitectura, hitos geográficos y consejos locales.',
      carregando3d: 'Cargando modelo 3D...',
    },
    mapa: {
      titulo: 'Mapa interactivo de João Pessoa',
      subtitulo:
        'Selecciona una playa o punto turístico abajo para ubicarlo directamente en el mapa de la ciudad.',
      abrirGoogleMaps: 'Abrir en Google Maps',
      todos: 'Vista general de la costa',
      categoriaPraia: 'Playa',
      categoriaPonto: 'Punto turístico',
    },
    naoEncontrada: {
      titulo: 'Página no encontrada',
      texto: 'La dirección que abriste no existe en este sitio.',
      voltar: 'Volver al inicio',
    },
    rodape:
      'João Pessoa, Paraíba. Proyecto de la asignatura Front-end Frameworks hecho con React y Vite.',
  },
}
