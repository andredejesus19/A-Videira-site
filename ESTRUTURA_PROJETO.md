# ESTRUTURA DO PROJETO

## Organização de Arquivos

```
App-videira/
├── app/
│   ├── layout.tsx          Layout raiz com metadata
│   ├── page.tsx            Página inicial com seções
│   └── globals.css         Estilos globais e Tailwind
│
├── components/
│   ├── Header.tsx          Navegação e menu responsivo
│   ├── Hero.tsx            Seção hero com logo e CTA
│   ├── Dashboard.tsx       Cards de funcionalidades
│   ├── Destaque.tsx        Seção de evento em destaque
│   ├── Lideranca.tsx       Seção da liderança
│   └── Footer.tsx          Rodapé com links e informações
│
├── public/                 Imagens, ícones e assets públicos
├── scripts/                Utilitários do projeto
├── package.json            Dependências
├── tsconfig.json           Config TypeScript
├── tailwind.config.js      Config Tailwind
├── postcss.config.js       Config PostCSS
├── next.config.js          Config Next.js
└── README.md               Documentação
```

## O que cada componente faz

**Header**
Navegação fixa no topo com logo, botões de menu e layout responsivo.

**Hero**
Seção inicial com título, descrição e CTA para engajar o visitante.

**Dashboard**
Apresenta os cards de funcionalidades do site usando ícones e conteúdo principal.

**Destaque**
Banner de destaque para evento com imagem e call-to-action.

**Liderança**
Apresenta a liderança com imagem, texto de apoio e contexto institucional.

**Footer**
Rodapé com links, redes sociais e informações de contato.

## Configuração

O projeto usa:
- Next.js 14 com App Router
- React 18
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Para começar

```bash
npm install
npm run dev
```

Depois acesse `http://localhost:3000`

## Para produção

```bash
npm run build
npm start
```

## Imagens e Assets

O diretório `public/` contém as imagens do site:
- `congresso-mulheres.jpg`
- `pastor-miguel-holanda.jpg`
- `logo-igreja-a-videira-branco.png`
- `icone-agenda.png`
- `icone-biblia.png`
- `icone-contribua.png`
- `icone-leituras.png`
- `icone-notificacao.png`
- `icone-oracao.png`
- `icone-play.png`
- `icone-redes.png`
- `icone-user-account.png`
- `img-proximo-evento.png`
- `img-para-sua-edificacao.png`
- `logo-apple-branco.png`
- `logo-google-g.png`

## Deploy

O site está pronto para deploy em Vercel, Netlify ou qualquer servidor Node.js que suporte Next.js.
