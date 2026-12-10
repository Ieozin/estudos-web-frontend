# 01 - Hub de Path of Exile 2 (PoE 2)

Pagina web tematica de Path of Exile 2 construida passo a passo para praticar HTML5 semantico, CSS3 responsivo (Mobile-First), JavaScript pontual, QA e deploy profissional.

## Briefing Rapido

- **Objetivo:** Reunir em uma unica pagina rapida e responsiva as classes novas da versao 1.0 (**Duelist** e **Shadow**) em primeiro plano com trailers oficiais rodando, contador regressivo para o lancamento de **11/12/2026**, aba de **Perdiveis da Campanha (Atos 1-6)**, seletor de builds no **Maxroll** e resumo da liga **Conquerors of Wraeclast**.
- **Publico-alvo:** Jogadores de Path of Exile 2 que buscam informacao rapida em desktop e celular.
- **Referencia de inspiracao:** Wraeclast Hub (criado por um amigo), reinterpretado com identidade propria em tons de sangue e preto.

## Estrutura do Projeto

- `index.html`: Esqueleto semantico HTML5, players oficiais incorporados, sistema de 5 abas (`role="tablist"`) e aba Quem Somos & Cafe (Pix).
- `css/style.css`: Variaveis em `:root` (Sangue & Preto), reset CSS, layout Mobile-First, Flexbox e Grid responsivo.
- `js/main.js`: Abas acessiveis, contador regressivo ao vivo (11/12/2026), checklist de perdiveis salvo em `localStorage`, filtro de builds e copia de chave Pix com 1 clique.
- `assets/images/`: Imagens otimizadas do projeto (`hero-blood-sanctum.webp` em `.webp`).

## Progresso das Camadas

- [x] **Camada 1:** HTML5 Semantico (Esqueleto, acessibilidade basica e SEO)
- [x] **Camada 2:** CSS3 Base, Design System (`:root` Sangue & Preto), Header e Hero Mobile-First
- [x] **Camada 3:** Hero Compacto 1.0 (11/12), Videos Oficiais em Primeiro Plano e Abas com Perdiveis, Builds e Liga
- [x] **Camada 4:** JavaScript Completo (Countdown ao vivo 11/12, persistencia em `localStorage`, Filtro de Builds, aba Quem Somos & Pix)
- [ ] **QA e Deploy Final:** Lighthouse completo, testes finais de viewport e ajustes pós-feedback

## Deploy Gratuito

- **GitHub Pages:** `https://ieozin.github.io/estudos-web-frontend/01-poe2-hub/`
- **Cloudflare Pages (opcional `.pages.dev`):** Conectar `Ieozin/estudos-web-frontend`, deixar Build command vazio e definir Build output directory como `01-poe2-hub`.
