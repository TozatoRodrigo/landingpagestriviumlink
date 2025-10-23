# 🛠️ Comandos Úteis - Strivium Landing Page

Referência rápida de comandos para desenvolvimento.

## 📦 NPM

### Instalação
```bash
# Instalar dependências
npm install

# Instalar dependência específica
npm install nome-do-pacote

# Instalar dependência de desenvolvimento
npm install -D nome-do-pacote

# Atualizar dependências
npm update

# Verificar dependências desatualizadas
npm outdated
```

### Scripts do Projeto
```bash
# Desenvolvimento (porta 3000)
npm run dev

# Build para produção
npm run build

# Executar build de produção
npm start

# Limpar cache do Next.js
rm -rf .next
```

## 🎨 shadcn/ui

### Adicionar componentes
```bash
# Adicionar um componente
npx shadcn@latest add button

# Adicionar múltiplos componentes
npx shadcn@latest add button card input

# Listar componentes disponíveis
npx shadcn@latest add

# Atualizar componentes
npx shadcn@latest update
```

### Componentes úteis para adicionar
```bash
# Formulários
npx shadcn@latest add input label textarea checkbox select

# Navegação
npx shadcn@latest add navigation-menu tabs accordion

# Feedback
npx shadcn@latest add alert dialog toast

# Layout
npx shadcn@latest add separator avatar badge

# Dados
npx shadcn@latest add table
```

## 💳 Stripe CLI (Opcional)

### Instalação
```bash
# macOS (Homebrew)
brew install stripe/stripe-cli/stripe

# Verificar instalação
stripe --version
```

### Comandos
```bash
# Login
stripe login

# Testar webhooks localmente
stripe listen --forward-to localhost:3000/api/webhook

# Criar produto
stripe products create --name="Strivium" --description="Plano de Lançamento"

# Criar preço
stripe prices create --product=prod_xxx --unit-amount=1999 --currency=brl --recurring[interval]=month

# Listar produtos
stripe products list

# Listar preços
stripe prices list
```

## 🔍 Debugging

### Logs do Next.js
```bash
# Modo verbose
npm run dev -- --verbose

# Verificar build
npm run build -- --debug
```

### Verificar TypeScript
```bash
# Verificar erros de tipo
npx tsc --noEmit

# Watch mode
npx tsc --noEmit --watch
```

### Verificar ESLint (se instalado)
```bash
# Verificar erros
npx eslint .

# Corrigir automaticamente
npx eslint . --fix
```

## 🧪 Testes

### Testar localmente
```bash
# Abrir em diferentes portas
npm run dev -- -p 3001

# Testar build de produção localmente
npm run build && npm start
```

### Testar Stripe
```bash
# Usar cartão de teste
# 4242 4242 4242 4242 (sucesso)
# 4000 0000 0000 0002 (falha)
```

## 🚀 Deploy

### Vercel
```bash
# Instalar Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy para produção
vercel --prod

# Ver logs
vercel logs
```

### Build local
```bash
# Build otimizado
npm run build

# Analisar bundle
npm run build -- --analyze
```

## 🔧 Git

### Comandos básicos
```bash
# Inicializar repositório
git init

# Adicionar arquivos
git add .

# Commit
git commit -m "feat: landing page inicial"

# Push
git push origin main

# Ver status
git status

# Ver histórico
git log --oneline
```

### Branches
```bash
# Criar branch
git checkout -b feature/nova-funcionalidade

# Mudar de branch
git checkout main

# Merge
git merge feature/nova-funcionalidade

# Deletar branch
git branch -d feature/nova-funcionalidade
```

## 📊 Performance

### Analisar bundle
```bash
# Instalar analisador
npm install -D @next/bundle-analyzer

# Adicionar ao next.config.ts:
# const withBundleAnalyzer = require('@next/bundle-analyzer')({
#   enabled: process.env.ANALYZE === 'true',
# })
# module.exports = withBundleAnalyzer(nextConfig)

# Analisar
ANALYZE=true npm run build
```

### Lighthouse
```bash
# Instalar Lighthouse CLI
npm install -g lighthouse

# Executar análise
lighthouse http://localhost:3000 --view

# Salvar relatório
lighthouse http://localhost:3000 --output html --output-path ./report.html
```

## 🔒 Segurança

### Verificar vulnerabilidades
```bash
# Audit de segurança
npm audit

# Corrigir automaticamente
npm audit fix

# Corrigir forçadamente
npm audit fix --force
```

### Verificar dependências
```bash
# Listar dependências
npm list

# Verificar versões
npm outdated

# Atualizar para versões seguras
npm update
```

## 🧹 Limpeza

### Limpar cache e builds
```bash
# Limpar cache do Next.js
rm -rf .next

# Limpar node_modules
rm -rf node_modules

# Limpar tudo e reinstalar
rm -rf node_modules .next && npm install

# Limpar cache do npm
npm cache clean --force
```

## 📱 Testes Mobile

### Usando ngrok (expor localhost)
```bash
# Instalar ngrok
brew install ngrok

# Expor porta 3000
ngrok http 3000

# Acessar URL gerada no celular
```

### Usando dispositivos reais
```bash
# Descobrir IP local
ifconfig | grep "inet "

# Acessar no celular
# http://SEU_IP:3000
```

## 🔄 Atualizações

### Atualizar Next.js
```bash
# Atualizar para última versão
npm install next@latest react@latest react-dom@latest

# Verificar versão
npx next --version
```

### Atualizar Tailwind
```bash
# Atualizar Tailwind
npm install -D tailwindcss@latest @tailwindcss/postcss@latest
```

### Atualizar shadcn/ui
```bash
# Atualizar todos os componentes
npx shadcn@latest update
```

## 📝 Utilitários

### Gerar componente
```bash
# Criar novo componente
mkdir -p components/NovoComponente
touch components/NovoComponente/index.tsx
```

### Formatar código (se Prettier instalado)
```bash
# Instalar Prettier
npm install -D prettier

# Formatar todos os arquivos
npx prettier --write .

# Verificar formatação
npx prettier --check .
```

### TypeScript
```bash
# Gerar tipos
npx tsc --declaration --emitDeclarationOnly

# Verificar configuração
npx tsc --showConfig
```

## 🎯 Atalhos Úteis

### Durante desenvolvimento
```bash
# Ctrl + C - Parar servidor
# Ctrl + Z - Suspender processo
# fg - Retomar processo suspenso
```

### Múltiplos comandos
```bash
# Executar em sequência
npm run build && npm start

# Executar em paralelo (instalar concurrently)
npm install -D concurrently
npx concurrently "npm run dev" "stripe listen"
```

## 📚 Documentação

### Abrir documentação
```bash
# Next.js
open https://nextjs.org/docs

# Stripe
open https://stripe.com/docs

# Tailwind
open https://tailwindcss.com/docs

# shadcn/ui
open https://ui.shadcn.com
```

## 🔗 Links Rápidos

```bash
# Localhost
open http://localhost:3000

# Stripe Dashboard
open https://dashboard.stripe.com

# Vercel Dashboard
open https://vercel.com/dashboard

# Google Analytics
open https://analytics.google.com
```

## 💡 Dicas

### Alias úteis (adicionar ao ~/.zshrc)
```bash
# Atalhos para comandos comuns
alias nrd="npm run dev"
alias nrb="npm run build"
alias nrs="npm start"
alias nci="npm ci"
alias ncc="npm cache clean --force"

# Recarregar shell
source ~/.zshrc
```

### Scripts personalizados (package.json)
```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "clean": "rm -rf .next node_modules",
    "fresh": "npm run clean && npm install",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "analyze": "ANALYZE=true npm run build"
  }
}
```

---

**Dica:** Salve este arquivo como referência rápida durante o desenvolvimento!
