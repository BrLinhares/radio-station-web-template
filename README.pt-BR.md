### 2. `README.pt-BR.md` (Versão em português)

```markdown
# 📻 Portal de Rádio Local (FM 97,3)

Um modelo de site responsivo e sem dependências externas, projetado para emissoras de rádio FM locais. Desenvolvido com HTML5 puro, CSS moderno (`light-dark()`, CSS Grid) e JavaScript Vanilla, conta com um dial analógico retrô em SVG, player fixo de transmissão ao vivo, grade de programação automática por horário e portal completo de notícias com leitor em modal.

[![Licença: MIT](https://img.shields.io/badge/Licença-MIT-blue.svg)](LICENSE)
![Tecnologias](https://img.shields.io/badge/Stack-HTML5%20%7C%20CSS3%20%7C%20Vanilla%20JS-ff4f2e)

> 🇺🇸 *Read this documentation in [English](README.md).*

## ✨ Funcionalidades

- **Player Fixo ao Vivo:** Barra de áudio persistente no rodapé com sincronização de estado (tocar/pausar) entre todos os botões da página, controle de volume e equalizador animado.
- **Grade de Programação Inteligente:** Destaca automaticamente o programa que está "No ar" e exibe o locutor atual com base no relógio local do visitante.
- **Dial Retrô Interativo:** Ilustração vetorial (SVG) de um rádio clássico sintonizado, com ondas de sinal animadas conforme o áudio é reproduzido.
- **Portal de Notícias da Cidade (`noticias.html`):**
  - Destaque principal no topo da página.
  - Filtros rápidos por categoria e campo de busca em tempo real.
  - Ranking automático de matérias "Mais lidas".
  - Leitor nativo em `<dialog>` com âncoras compartilháveis na URL (`#id-da-noticia`) e botão direto para compartilhar no WhatsApp.
- **Tema Claro e Escuro Automático:** Adaptação nativa às preferências do sistema operacional via `color-scheme` e `light-dark()`.
- **Sem Etapa de Build:** Arquivos estáticos prontos para hospedar gratuitamente no GitHub Pages, Netlify, Vercel ou qualquer servidor web comum.

## 📂 Estrutura do Projeto

```text
local-radio-portal/
├── index.html          # Página inicial (Dial SVG, Grade, Últimas Notícias, Transmissões, Anuncie)
├── noticias.html       # Portal de notícias (Destaque, Filtros, Busca, Mais Lidas, Leitor Modal)
├── style.css           # Estilos globais com suporte nativo a Light/Dark mode
├── app.js              # Lógica do player de áudio, horário da grade e dados de exemplo
├── LICENSE             # Licença MIT
├── README.md           # Documentação em inglês
└── README.pt-BR.md     # Documentação em português