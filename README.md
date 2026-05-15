# Igreja A Videira - Site Institucional

## 🎯 Visão Geral

Site institucional moderno e responsivo para a Igreja A Videira, desenvolvido com Next.js 14 (App Router) e Tailwind CSS.

## 🚀 Tecnologias

- **Next.js 14** - Framework React com SSR/SSG
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animações fluidas
- **Lucide React** - Ícones SVG

## 📁 Estrutura de Pastas

```
App-videira/
├── app/
│   ├── layout.tsx          # Layout raiz
│   ├── page.tsx            # Página inicial (Landing Page)
│   └── globals.css         # Estilos globais
├── components/
│   ├── Hero.tsx            # Seção hero com logo e CTA
│   ├── Dashboard.tsx       # Grid 3x2 de funcionalidades
│   ├── Destaque.tsx        # Seção com evento em destaque
│   ├── Lideranca.tsx       # Card de liderança
│   └── Footer.tsx          # Rodapé com redes sociais e contato
├── public/
│   └── assets/
│       └── imagens/        # Imagens otimizadas do projeto
├── package.json            # Dependências
├── tsconfig.json           # Config TypeScript
├── tailwind.config.js      # Config Tailwind
├── postcss.config.js       # Config PostCSS
├── next.config.js          # Config Next.js
└── .gitignore              # Arquivos ignorados
```

## 🎨 Paleta de Cores

- **Roxo Profundo**: `#4B1662` - Cor primária da marca
- **Roxo Escuro**: `#2d0e3f` - Cor secundária
- **Roxo Claro**: `#7a3d96` - Acentos
- **Amarelo**: `#FBBF24` - CTAs e destaques
- **Laranja**: `#FB923C` - Gradientes

## 📦 Instalação

### Pré-requisitos

- Node.js 18+
- npm ou yarn

### Passos

1. **Instale as dependências:**

   ```bash
   npm install
   ```

   Ou com yarn:

   ```bash
   yarn install
   ```

2. **Configure as imagens:**

   Certifique-se de que as imagens estão em `public/`:
   - `logo-igreja-a-videira-branco.png`
   - `icone-agenda.png`
   - `icone-contribua.png`
   - `icone-oracao.png`
   - `icone-leituras.png`
   - `icone-biblia.png`
   - `icone-redes.png`
   - `icone-user-account.png`
   - `img-proximo-evento.png`
   - `img-para-sua-edificacao.png`

3. **Inicie o servidor de desenvolvimento:**

   ```bash
   npm run dev
   ```

   A aplicação estará disponível em `http://localhost:3000`

## 🏗️ Build para Produção

```bash
npm run build
npm start
```

## 📱 Responsividade

O site é totalmente responsivo com breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎭 Animações

Todas as seções possuem animações suaves com Framer Motion:
- Fade-in ao rolar a página (scroll trigger)
- Hover effects nos cards
- Transições de escala e opacidade

## 🔧 Customização

### Mudar Cores

Edite `tailwind.config.js`:

```js
colors: {
  'videira-purple': '#sua-cor-aqui',
  // ...
}
```

### Adicionar Novas Seções

1. Crie um novo componente em `components/`
2. Importe em `app/page.tsx`
3. Adicione as animações com Framer Motion

## 📞 Contato

Para suporte ou dúvidas sobre a estrutura, entre em contato com o desenvolvedor.

## 📄 Licença

© 2026 Igreja A Videira - Todos os direitos reservados.
