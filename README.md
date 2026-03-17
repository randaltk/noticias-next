# Portal de Notícias

Projeto de conclusão do curso **Next.js Intermediário** — página de notícias com App Router, MUI e boas práticas (SEO, a11y, performance).

## Tecnologias

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **MUI (Material UI)** — componentes e estilização
- **Material Icons**

## Estrutura do projeto

```
src/
├── app/                    # App Router
│   ├── layout.tsx          # Layout raiz (Header + Footer)
│   ├── template.tsx
│   ├── loading.tsx         # Estado de carregamento
│   ├── error.tsx           # Tratamento de erro
│   ├── not-found.tsx       # 404
│   ├── page.tsx            # Redireciona para /home
│   ├── home/
│   ├── noticias/
│   │   └── [slug]/         # Rota dinâmica
│   ├── faq/
│   └── contatos/
├── components/             # Componentes reutilizáveis
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── Breadcrumbs.tsx
│   ├── NewsCard.tsx
│   └── ContactForm.tsx
├── theme/                  # MUI theme
└── data/                   # Dados mock (notícias)
```

## Rotas

| Rota | Descrição |
|------|-----------|
| `/` | Redireciona para `/home` |
| `/home` | Lista de notícias em destaque |
| `/noticias` | Lista de todas as notícias |
| `/noticias/[slug]` | Página da notícia (dinâmica) |
| `/faq` | Perguntas frequentes (accordion) |
| `/contatos` | Formulário de contato |

## Como rodar

```bash
# Instalar dependências (se ainda não fez)
npm install

# Desenvolvimento
npm run dev

# Build de produção
npm run build

# Rodar em produção
npm start
```

Acesse [http://localhost:3000](http://localhost:3000). A raiz (`/`) redireciona para `/home`.

## Padrão de commits

- `feat:` — nova funcionalidade  
- `fix:` — correção de bug  
- `chore:` — tarefas de build, config, etc.

## Próximos passos (desafio)

- [ ] Validação do formulário de contato com **Zod**
- [ ] **Lazy loading** e **Skeleton** nas listagens
- [ ] **SEO**: meta tags por página, Open Graph
- [ ] **Testes**: Jest + React Testing Library (cobertura mínima 80%)
- [ ] Consumo de API real de notícias
- [ ] Paginação ou infinite scroll
- [ ] Filtro por categoria
- [ ] Dark mode
- [ ] Deploy (Vercel)

## Licença

Uso educacional — curso Next.js Intermediário.
