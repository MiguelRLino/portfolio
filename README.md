# Portfólio Developer XP

Portfólio e currículo em forma de área de trabalho, inspirado nos computadores do início dos anos 2000.
Feito com Next.js (App Router), React, TypeScript, Tailwind CSS, XP.css, Zustand, React Rnd e Framer Motion.
Não usa backend: todo o conteúdo fica em `src/data`.

## Executar localmente

Requer Node.js 20.9 ou superior.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run typecheck` | Verifica os tipos |
| `npm run lint` | Verifica o padrão de código |
| `npm run build` | Gera a versão de produção |
| `npm start` | Serve a versão de produção |

## Editar suas informações

| Arquivo | Conteúdo |
| --- | --- |
| `src/data/profile.ts` | Nome, título, localização, apresentação, objetivos, idiomas e PDF |
| `src/data/experience.ts` | Experiências profissionais |
| `src/data/education.ts` | Formação, cursos e certificações |
| `src/data/skills.ts` | Habilidades por categoria |
| `src/data/projects.ts` | Projetos |
| `src/data/socials.ts` | E-mail, WhatsApp, LinkedIn e GitHub |

Textos entre `[colchetes]` são placeholders. Eles aparecem em amarelo no site e ficam fora do SEO.
Para achar os que faltam, procure por `"[` dentro de `src/data`.

### Contatos

Preencha `value` (texto exibido) e `url` (endereço). Sem `url`, o canal aparece como "Offline".

- E-mail: `mailto:voce@exemplo.com`
- WhatsApp: `https://wa.me/5511999999999` (país, DDD e número, só dígitos)
- LinkedIn e GitHub: endereço completo do perfil

### Habilidades

`level` é opcional e só aparece quando informado. Para novos ícones, salve um SVG em
`public/icons/skills` e informe o caminho em `icon`. O [Simple Icons](https://simpleicons.org) tem a maioria das tecnologias.

## Cadastrar um projeto

Acrescente um objeto à lista em `src/data/projects.ts`:

```ts
{
  id: "meu-projeto",
  name: "Meu Projeto",
  description: "O que ele resolve e qual foi o seu papel.",
  icon: "/icons/app.svg",
  thumbnail: "/projects/meu-projeto.webp",
  technologies: ["Next.js", "TypeScript"],
  category: "Aplicação web",
  status: "published", // "published", "development" ou "archived"
  liveUrl: "https://meu-projeto.com",
  githubUrl: "https://github.com/usuario/meu-projeto",
  featured: true,
  createdAt: "2026-03",
}
```

Ele aparece sozinho em "Meus Projetos". Com `featured: true`, ganha também um atalho na área de trabalho,
que abre `liveUrl` em uma nova janela do navegador. Sem `liveUrl`, o atalho mostra os detalhes e o botão de acesso fica desativado.

## Substituir imagens

| Imagem | Onde fica | Tamanho sugerido |
| --- | --- | --- |
| Sua foto | Salve em `public/images` e informe em `photo`, no `profile.ts` | Quadrada, 400 × 400 |
| Telas dos projetos | `public/projects` | 1280 × 720 |
| Ícones de projetos | `public/icons` | SVG ou PNG de 96 × 96 |
| Papéis de parede | `public/wallpapers`, listados em `src/data/wallpapers.ts` | 1920 × 1080, WebP |
| Favicon | `src/app/icon.svg` e `src/app/apple-icon.png` | 180 × 180 no PNG |
| Imagem de compartilhamento | `src/app/opengraph-image.png` | 1200 × 630 |

## Adicionar o currículo em PDF

1. Salve o arquivo em `public/documents/curriculo.pdf`.
2. Em `src/data/profile.ts`, use `resumePdf: "/documents/curriculo.pdf"`.

Enquanto `resumePdf` estiver vazio, o botão de download fica desativado.

## Publicar na Vercel

1. Envie o projeto para um repositório no GitHub.
2. Em https://vercel.com/new, importe o repositório. As configurações padrão de Next.js já servem.
3. Se usar domínio próprio, crie a variável `NEXT_PUBLIC_SITE_URL` com o endereço completo (veja `.env.example`) e publique de novo.

## Organização

```
src/
├── app/            Página, metadados, sitemap e robots
├── components/
│   ├── desktop/       Papel de parede, ícones e boas-vindas
│   ├── windows/       Moldura, controles e gerenciador de janelas
│   ├── taskbar/       Barra de tarefas, relógio e notificações
│   ├── start-menu/    Menu Iniciar
│   ├── applications/  Conteúdo de cada janela
│   └── ui/            Peças reutilizáveis
├── data/           Conteúdo editável
├── hooks/          Relógio, media query e fechamento de menus
├── lib/            Ações, terminal e formatação
├── stores/         Janelas, explorador e preferências (Zustand)
├── styles/         Tema, um arquivo por área
└── types/          Tipos compartilhados
```

Para criar uma janela nova: inclua o id em `AppId` (`src/types`), descreva-a em `src/data/apps.ts` e registre o
componente em `src/components/applications/registry.tsx`.

## Observações

- A XP.css fica em `src/styles/vendor`, como cópia local: a versão do npm tem seletores inválidos que impedem o `npm run dev` de abrir a página.
- Os papéis de parede, ícones e o logotipo são originais. XP.css usa licença MIT, e os ícones de tecnologias vêm do Simple Icons (CC0).
