# 🚀 Guia de Deploy para Vercel

## Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [Vercel CLI](https://vercel.com/docs/cli) (opcional)
- Conta no [Vercel](https://vercel.com)

---

## 📁 Arquivos de Configuração

### 1. **vercel.json** (já criado)
Configuração principal para o Vercel saber como buildar o projeto.

```json
{
  "version": 2,
  "builds": [
    {
      "src": "package.json",
      "use": "@vercel/nitro",
      "config": { "preset": "vercel" }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "/"
    }
  ]
}
```

### 2. **.vercelignore** (já criado)
Arquivos que não devem ser deployados.

---

## 🛠️ Instalação de Dependências

### 1. Instale o adapter do Nitro para Vercel:

```bash
npm install @vercel/nitro --save-dev
```

ou

```bash
bun add -d @vercel/nitro
```

### 2. Instale o Vercel CLI (opcional, para deploy via terminal):

```bash
npm install -g vercel
```

---

## ⚙️ Configuração do Projeto

### 1. Verifique o `package.json`
Seus scripts já estão configurados corretamente:
```json
"scripts": {
  "dev": "vite dev",
  "build": "vite build",
  "preview": "vite preview"
}
```

### 2. Verifique as variáveis de ambiente
O arquivo `.env` já contém as configurações do Supabase:
```
SUPABASE_PROJECT_ID
SUPABASE_PUBLISHABLE_KEY
SUPABASE_URL
VITE_SUPABASE_PROJECT_ID
VITE_SUPABASE_PUBLISHABLE_KEY
VITE_SUPABASE_URL
```

**⚠️ IMPORTANTE:** No Vercel, adicione essas variáveis em:
- **Settings → Environment Variables** no dashboard do seu projeto

---

## 🚀 Método 1: Deploy via Dashboard (Recomendado)

### Passo 1: Conecte ao GitHub
1. Acesse [https://vercel.com](https://vercel.com)
2. Clique em **"Add New" → "Project"**
3. Conecte sua conta do GitHub
4. Selecione o repositório **TUKTUK-PEDRO-LISBON**

### Passo 2: Configurações do Projeto
1. **Project Name:** `tuktuk-pedro-lisbon` (ou outro nome)
2. **Framework Preset:** Selecione **"Other"** ou **"Vite"**
3. **Build Command:** `bun run build` (ou `npm run build`)
4. **Output Directory:** `.output`
5. **Install Command:** `bun install` (ou `npm install`)
6. **Root Directory:** (deixe em branco)

### Passo 3: Variáveis de Ambiente
1. Vá em **Settings → Environment Variables**
2. Adicione todas as variáveis do seu `.env`:
   - `SUPABASE_PROJECT_ID`
   - `SUPABASE_PUBLISHABLE_KEY`
   - `SUPABASE_URL`
   - `VITE_SUPABASE_PROJECT_ID`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
   - `VITE_SUPABASE_URL`

### Passo 4: Deploy
1. Clique em **"Deploy"**
2. Aguarde o build (pode demorar alguns minutos)
3. Após o deploy, acesse o URL fornecido

---

## 🚀 Método 2: Deploy via CLI

### Passo 1: Instale o Vercel CLI
```bash
npm install -g vercel
```

### Passo 2: Faça login
```bash
vercel login
```

### Passo 3: Link o projeto
```bash
vercel link
```
(Siga as instruções para conectar ao seu projeto Vercel)

### Passo 4: Deploy
```bash
vercel --prod
```

---

## ⚡ Configurações Adicionais Recomendadas

### 1. **Domínio Customizado** (opcional)
- Vá em **Settings → Domains** no dashboard do Vercel
- Adicione seu domínio (ex: `tuktukpedrolisbon.com`)
- Configure os DNS no seu registrador

### 2. **Auto-Deploys**
- No dashboard do Vercel, vá em **Git**
- Ative **"Automatic Deploys"** para que o site seja atualizado automaticamente quando você fazer push para o GitHub

### 3. **Performance**
- O TanStack Start + Nitro já é otimizado para performance
- O Vercel automaticamente:
  - Comprime assets
  - Faz cache no edge
  - Otimiza imagens

---

## 📋 Checklist Antes do Deploy

- [ ] Arquivo `vercel.json` está na raiz do projeto
- [ ] Arquivo `.vercelignore` está na raiz do projeto
- [ ] Pacote `@vercel/nitro` está instalado (`npm install @vercel/nitro --save-dev`)
- [ ] Todas as variáveis de ambiente estão configuradas no Vercel
- [ ] Imagens estão no formato otimizado (WebP recomendado)
- [ ] Arquivo `src/lib/images.ts` está com todos os caminhos corretos
- [ ] Testou localmente com `npm run build` e `npm run preview`

---

## 🔍 Verificando o Build Localmente

Antes de deployar, teste o build localmente:

```bash
# Instalar dependências
npm install

# Fazer build
npm run build

# Preview do build
npm run preview
```

Acesse `http://localhost:4173` para verificar se tudo está funcionando.

---

## ❓ Solução de Problemas

### 1. **Build falha com erro de dependências**
```bash
rm -rf node_modules package-lock.json
npm install
```

### 2. **Imagens não aparecem**
- Verifique se os caminhos em `src/lib/images.ts` estão corretos
- As imagens devem estar em `public/images/`
- O nome dos arquivos deve ser exatamente igual ao do `images.ts`

### 3. **Variáveis de ambiente não funcionam**
- Verifique se as variáveis foram adicionadas corretamente no dashboard do Vercel
- As variáveis com prefixo `VITE_` são expostas ao client-side
- As variáveis sem prefixo são apenas para server-side

### 4. **404 em todas as páginas**
- Verifique se o `vercel.json` está correto
- Tente redeployar
- Verifique se o `.output` foi gerado corretamente

---

## 📞 Suporte

- [Documentação TanStack Start](https://tanstack.com/start)
- [Documentação Vercel](https://vercel.com/docs)
- [Documentação Nitro](https://nitro.unjs.io/)

---

## 🎯 Projeto Pronto para Deploy!

Seu projeto **TUKTUK-PEDRO-LISBON** está configurado para:
- ✅ Deploy no Vercel
- ✅ SSR (Server-Side Rendering)
- ✅ Suporte a multi-idiomas (PT, EN, ES, FR)
- ✅ Imagens otimizadas
- ✅ Integração com Supabase

**Próximos passos:**
1. Instale o `@vercel/nitro`
2. Adicione as variáveis de ambiente no Vercel
3. Deploy via dashboard ou CLI
4. Acesse seu site online! 🚀
