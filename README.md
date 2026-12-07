# 🚖 TukTuk Pedro Lisbon

> **Passeios autênticos em Lisboa com TukTuk elétrico**

Site oficial para reservas e informações sobre passeios turísticos em Lisboa, oferecendo experiências únicas a bordo de TukTuks elétricos pelos bairros históricos da cidade.

--- 

## 🌟 **Recursos**

- ✅ **Reservas online** - Sistema de agendamento fácil e intuitivo
- ✅ **Multi-idiomas** - Português, Inglês, Espanhol e Francês
- ✅ **Passeios personalizados** - Roteiros adaptados aos seus interesses
- ✅ **Galeria de fotos** - Imagens de alta qualidade dos passeios
- ✅ **Frota moderna** - TukTuks elétricos e confortáveis
- ✅ **Avaliações de clientes** - Feedback e experiências de quem já viveu
- ✅ **SEO otimizado** - Páginas bem ranqueadas nos buscadores
- ✅ **Design responsivo** - Funciona perfeitamente em mobile, tablet e desktop

--- 

## 🛠️ **Tecnologias Usadas**

### **Frontend**
| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| [React](https://react.dev/) | 19.2.0 | Biblioteca principal |
| [TypeScript](https://www.typescriptlang.org/) | 5.8.3 | Tipagem estática |
| [TanStack Router](https://tanstack.com/router) | 1.170.42 | Roteamento avançado |
| [TanStack Start](https://tanstack.com/start) | 1.168.61 | Framework full-stack React |
| [Tailwind CSS](https://tailwindcss.com/) | 4.3.5 | Estilização utilitária |
| [Radix UI](https://www.radix-ui.com/) | Various | Componentes acessíveis |
| [shadcn/ui](https://ui.shadcn.com/) | Latest | Componentes UI prontos |
| [Lucide React](https://lucide.dev/) | 0.575.0 | Ícones |
| [Recharts](https://recharts.org/) | 2.15.4 | Gráficos |
| [Sonner](https://sonner.emilkowal.ski/) | 2.0.7 | Notificações toast |

### **Backend & Database**
| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| [Supabase](https://supabase.com/) | - | Database + Auth + Storage |
| [Nitro](https://nitro.unjs.io/) | 3.0.260603-beta | Server framework |
| [Drizzle ORM](https://orm.drizzle.team/) | - | ORM para Supabase |

### **Build & Deploy**
| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| [Vite](https://vitejs.dev/) | 8.1.7 | Build tool |
| [Bun](https://bun.sh/) | - | Runtime JavaScript |
| [Vercel](https://vercel.com/) | - | Hosting recomendo |
| [ESLint](https://eslint.org/) | 9.32.0 | Linting |
| [Prettier](https://prettier.io/) | 3.7.3 | Formatação de código |

### **Outras Ferramentas**
| Ferramenta | Uso |
|-----------|-----|
| [Lovable](https://lovable.dev/) | IA para geração de código |
| [TinyPNG](https://tinypng.com/) | Compressão de imagens |
| [Squoosh](https://squoosh.app/) | Conversão para WebP |

--- 

## 📁 **Estrutura do Projeto**

```
tuktuk-pedro-lisbon/
├── public/                          # Arquivos estáticos
│   ├── images/                     # Imagens do site
│   │   └── shared/                # Imagens compartilhadas (todos idiomas)
│   │       ├── hero/              # Imagens de hero
│   │       ├── passeios/          # Imagens dos passeios
│   │       ├── frota/             # Imagens da frota
│   │       ├── galeria/           # Imagens da galeria
│   │       ├── pedro/             # Fotos do guia
│   │       └── maps/              # Mapas
│   └── favicon.ico                # Favicon
│
├── src/
│   ├── pages/                      # Páginas principais
│   │   ├── home.tsx               # Página inicial
│   │   ├── about.tsx              # Sobre nós
│   │   ├── booking.tsx            # Reservas
│   │   ├── contact.tsx            # Contato
│   │   ├── fleet.tsx              # Frota
│   │   ├── gallery.tsx            # Galeria
│   │   ├── legal.tsx              # Termos legais
│   │   ├── reviews.tsx            # Avaliações
│   │   ├── tour-detail.tsx        # Detalhes do passeio
│   │   └── tours.tsx              # Lista de passeios
│   │
│   ├── routes/                    # Rotas por idioma
│   │   ├── __root.tsx             # Raiz do router
│   │   ├── index.tsx              # Home PT
│   │   ├── en/                    # Inglês
│   │   ├── es/                    # Espanhol
│   │   └── fr/                    # Francês
│   │
│   ├── components/                # Componentes
│   │   ├── site/                  # Componentes do site
│   │   └── ui/                    # Componentes UI (shadcn)
│   │
│   ├── integrations/              # Integrações
│   │   └── supabase/              # Configuração Supabase
│   │       ├── client.ts          # Client Supabase
│   │       ├── server.client.ts   # Client server-side
│   │       └── types.ts           # Tipos TypeScript
│   │
│   ├── lib/                       # Utilitários
│   │   ├── images.ts              # Configuração de imagens
│   │   ├── site.ts                # Configuração do site
│   │   ├── seo.ts                 # SEO
│   │   └── ...
│   │
│   ├── i18n/                      # Internacionalização
│   │   ├── index.ts               # Configuração i18n
│   │   ├── paths.ts               # Caminhos por idioma
│   │   ├── pt.ts                  # Português
│   │   ├── en.ts                  # Inglês
│   │   ├── es.ts                  # Espanhol
│   │   └── fr.ts                  # Francês
│   │
│   ├── router.tsx                # Configuração do router
│   ├── server.ts                 # Server entry
│   └── start.ts                  # Start config
│
├── .env.example                   # Exemplo de variáveis de ambiente
├── .gitignore                     # Arquivos ignorados pelo Git
├── .vercelignore                  # Arquivos ignorados pelo Vercel
├── vercel.json                    # Configuração Vercel
├── DEPLOY-VERCEL.md               # Guia de deploy
├── IMAGEM-MAPEAMENTO.md           # Guia de imagens
├── package.json                   # Dependências e scripts
├── tsconfig.json                  # Configuração TypeScript
└── vite.config.ts                 # Configuração Vite
```

--- 

## 🏃 **Como Rodar Localmente**

### **Pré-requisitos**
- Node.js 18+ (recomendado: 20+)
- Bun (opcional, mas recomendado)
- Git

### **Instalação**

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/TUKTUK-PEDRO-LISBON.git
cd TUKTUK-PEDRO-LISBON

# Instale dependências (com npm)
npm install

# Ou com Bun (mais rápido)
bun install
```

### **Configurar Supabase**
1. Crie um projeto no [Supabase](https://supabase.com/)
2. Copie as variáveis de ambiente:
   - `SUPABASE_URL`
   - `SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_PROJECT_ID`
3. Crie um arquivo `.env` na raiz do projeto:
   ```env
   SUPABASE_URL=sua_url
   SUPABASE_PUBLISHABLE_KEY=sua_chave
   SUPABASE_PROJECT_ID=seu_id
   ```

### **Rodar o Projeto**

```bash
# Desenvolvimento
npm run dev
# ou
bun run dev

# Build para produção
npm run build

# Preview do build
npm run preview
```

Acesse: [http://localhost:3000](http://localhost:3000)

--- 

## 🚀 **Deploy no Vercel**

### **Passo 1: Configure o Vercel**
1. Acesse [https://vercel.com](https://vercel.com)
2. Conecte seu repositório GitHub
3. Selecione o projeto **TUKTUK-PEDRO-LISBON**

### **Passo 2: Configurações do Projeto**
- **Framework Preset:** Other
- **Build Command:** `bun run build`
- **Output Directory:** `.output`
- **Install Command:** `bun install`

### **Passo 3: Variáveis de Ambiente**
No dashboard do Vercel, vá em **Settings → Environment Variables** e adicione:
```
SUPABASE_URL=sua_url
SUPABASE_PUBLISHABLE_KEY=sua_chave
SUPABASE_PROJECT_ID=seu_id
```

### **Passo 4: Deploy**
Clique em **Deploy** e aguarde. Seu site estará online em minutos!

**Guia completo:** Veja [DEPLOY-VERCEL.md](DEPLOY-VERCEL.md)

--- 

## 📸 **Sistema de Imagens**

O projeto usa um sistema organizado para gerenciar imagens:

### **Estrutura**
```
public/images/shared/
├── hero/              # Imagens de hero
├── passeios/         # Imagens dos passeios
├── frota/            # Imagens da frota
├── galeria/          # Imagens da galeria
├── pedro/            # Fotos do guia
└── maps/             # Mapas
```

### **Configuração**
Todas as imagens são definidas em `src/lib/images.ts`:
```typescript
export const photos = {
  hero: "/images/shared/hero/home-hero.webp",
  experience: "/images/shared/hero/views-01.webp",
  guide: "/images/shared/pedro/pedro_junto_tuk-tuk.webp",
  // ...
};
```

**Guia completo:** Veja [IMAGEM-MAPEAMENTO.md](IMAGEM-MAPEAMENTO.md)

--- 

## 🔒 **Segurança**

✅ **Variáveis de ambiente protegidas** - Nenhuma chave é exposta no client-side
✅ **Supabase seguro** - Apenas `publishable key` (que pode ser pública, mas não é exposta)
✅ **Autenticação** - Sistema de autenticação configurado
✅ **HTTPS** - Todo tráfego é criptografado

**Importante:** Nunca compartilhe a `service_role key` do Supabase!

--- 

## 🌍 **Idiomas Suportados**

| Idioma | Código | URL |
|--------|--------|-----|
| Português | pt | `/` |
| Inglês | en | `/en/` |
| Espanhol | es | `/es/` |
| Francês | fr | `/fr/` |

--- 

## 📊 **SEO**

O projeto está otimizado para SEO:
- Meta tags configuradas
- Sitemap gerado automaticamente
- URLs amigáveis
- Imagens com `alt` text

--- 

## 🎨 **Design**

- **Paleta de cores:** Azul marinho, dourado, branco
- **Tipografia:** Fontes modernas e legíveis
- **Responsivo:** Funciona em todos os dispositivos
- **Acessibilidade:** Componentes acessíveis (Radix UI)

--- 

## 📞 **Contato**

- **Site:** [https://tuktukpedrolisbon.com](https://tuktukpedrolisbon.com)
- **Email:** contact@tuktukpedrolisbon.com
- **Telefone:** +351 912 345 678

--- 

## 🤝 **Contribuindo**

1. Faça um fork do projeto
2. Crie uma branch com a sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

--- 

## 📄 **Licença**

Projeto privado - Todos os direitos reservados

--- 

## 🙏 **Agradecimentos**

- [TanStack](https://tanstack.com/) - Framework excepcional
- [Supabase](https://supabase.com/) - Backend opensource
- [Vercel](https://vercel.com/) - Deploy fácil e rápido
- [Lovable](https://lovable.dev/) - IA para desenvolvimento

--- 

**Feito com ❤️ em Lisboa, Portugal**
