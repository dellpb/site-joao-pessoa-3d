# João Pessoa: onde o sol nasce primeiro

Site SPA feito com **React + Vite** para a disciplina de Front-end Frameworks.

## Como rodar

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # gera a pasta dist
```

## Requisitos da disciplina

| Tópico | Onde ver |
|---|---|
| 1. Estrutura gerada pelo Vite | `index.html`, `vite.config.js`, `package.json`, `src/main.jsx`, `public/` |
| 2. Conceito de SPA | `index.html` único + `react-router-dom` em `src/App.jsx` |
| 3. Componentes | `src/components/` e `src/pages/` |
| 4. Propriedades (props) | todos os componentes; os comentários no topo de cada um listam as props |
| 5. Bibliotecas | `react-router-dom`, `framer-motion`, `three`, `@react-three/fiber`, `@react-three/drei`, `lucide-react` |
| 6. Controle de estado | `useState` em `Praias.jsx`, `Header.jsx`, `ImagemTilt.jsx`, `TituloLiquido.jsx`, `VideoExpansivo.jsx`, `RevelacaoMouse.jsx`, `Farol3D.jsx` |
| 7. Dados separados | `src/data/` (cidade, praias, pontos, passeios, seções, navegação); CSS em `src/index.css` |

## Os 10 efeitos

| # | Efeito | Componente | Página |
|---|---|---|---|
| 1 | Animação ao scrollar | `Revelar.jsx` | todas |
| 2 | Imagem em 3D | `ImagemTilt.jsx` | Home |
| 3 | Efeito líquido | `TituloLiquido.jsx` (usado em `Hero.jsx`) | Home |
| 4 | Card minimalista | `PraiaCard.jsx` | Praias |
| 5 | Scroll diagonal | `ScrollDiagonal.jsx` | Praias |
| 6 | Preço em vidro | `CartaoPasseio.jsx` | Home |
| 7 | Vídeo expansivo | `VideoExpansivo.jsx` (vídeo em `public/video-joao-pessoa.mp4`) | Home |
| 8 | Sobreposição | `PontoCard.jsx` (`position: sticky`) | Pontos turísticos |
| 9 | Efeito 3D | `Farol3D.jsx` + `CenaFarol.jsx` | Pontos turísticos |
| 10 | Revelação com mouse | `RevelacaoMouse.jsx` | Home |

## Observações

- Os preços dos passeios são **exemplos fictícios** (`src/data/passeios.js`).
- O vídeo é uma animação curta gerada a partir da ilustração. Para usar outro vídeo, substitua `public/video-joao-pessoa.mp4`.
- As imagens são SVG em `src/assets`. Para usar fotos reais, troque os `import` em `src/data`.
- Quem tem "reduzir movimento" ativado no sistema vê as animações desligadas ou simplificadas.
- A cena 3D só carrega ao abrir a página de pontos turísticos (`React.lazy`). Sem WebGL, aparece uma imagem no lugar.
