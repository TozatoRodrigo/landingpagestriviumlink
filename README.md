# Strivium Landing Page

Landing page oficial de lançamento da Strivium – Comunicação Médica Inteligente.

## 🚀 Tecnologias

- **Next.js 16** - Framework React
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **shadcn/ui** - Componentes UI
- **Stripe** - Pagamentos e assinaturas
- **Lucide React** - Ícones

## 📋 Pré-requisitos

- Node.js 18+ instalado
- Conta Stripe (para configurar pagamentos)

## 🔧 Instalação

1. Clone o repositório e entre na pasta:
```bash
cd strivium-landing
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:

Copie o arquivo `.env.example` para `.env.local`:
```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione suas chaves do Stripe:
```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PRICE_ID=price_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 🎨 Configuração do Stripe

1. Acesse [Stripe Dashboard](https://dashboard.stripe.com/)
2. Crie um produto com assinatura mensal de R$19,99
3. Copie o `Price ID` do produto
4. Copie suas chaves API (Publishable Key e Secret Key)
5. Cole as chaves no arquivo `.env.local`

## 🏃 Executando o projeto

Modo desenvolvimento:
```bash
npm run dev
```

Acesse: [http://localhost:3000](http://localhost:3000)

Build para produção:
```bash
npm run build
npm start
```

## 📁 Estrutura do Projeto

```
strivium-landing/
├── app/
│   ├── api/
│   │   └── checkout/
│   │       └── route.ts          # API Stripe Checkout
│   ├── obrigado/
│   │   └── page.tsx               # Página de confirmação
│   ├── layout.tsx                 # Layout principal
│   ├── page.tsx                   # Página inicial
│   └── globals.css                # Estilos globais
├── components/
│   ├── ui/                        # Componentes shadcn/ui
│   ├── Header.tsx                 # Cabeçalho fixo
│   ├── Hero.tsx                   # Seção hero
│   ├── Problem.tsx                # Seção de problemas
│   ├── Solution.tsx               # Seção de solução
│   ├── Benefits.tsx               # Seção de benefícios
│   ├── Subscription.tsx           # Seção de assinatura
│   └── Footer.tsx                 # Rodapé
└── lib/
    └── utils.ts                   # Utilitários
```

## 🎨 Identidade Visual

- **Cor Primária:** #0F1C3F (Azul escuro)
- **Cor Secundária:** #365DF0 (Azul)
- **Cor Accent:** #EAF2FF (Azul claro)
- **Fonte:** Inter

## 📱 Seções da Landing Page

1. **Header** - Menu fixo com navegação e CTA
2. **Hero** - Título principal e botão de assinatura
3. **Problema** - Desafios da comunicação médica
4. **Solução** - Como o Strivium resolve
5. **Benefícios** - Principais vantagens
6. **Assinatura** - Plano e checkout Stripe
7. **Footer** - Links e informações

## 🔒 Segurança

- Nunca commite o arquivo `.env.local`
- Use variáveis de ambiente para chaves sensíveis
- Em produção, use as chaves live do Stripe

## 📦 Deploy

### Vercel (Recomendado)

1. Faça push do código para GitHub
2. Importe o projeto na [Vercel](https://vercel.com)
3. Configure as variáveis de ambiente
4. Deploy automático!

### Outras plataformas

Configure as variáveis de ambiente e execute:
```bash
npm run build
npm start
```

## 📄 Licença

© 2025 Strivium Healthtech. Todos os direitos reservados.
