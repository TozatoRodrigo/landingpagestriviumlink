# 🚀 Guia Rápido - Strivium Landing Page

## Início Rápido (5 minutos)

### 1. Instalar dependências
```bash
cd strivium-landing
npm install
```

### 2. Configurar variáveis de ambiente
```bash
cp .env.example .env.local
```

Edite `.env.local` e adicione suas chaves do Stripe (veja STRIPE_SETUP.md para detalhes).

### 3. Executar o projeto
```bash
npm run dev
```

Acesse: http://localhost:3000

## 🎯 Próximos Passos

### Configurar Stripe (Obrigatório para pagamentos)

1. Crie uma conta em [stripe.com](https://stripe.com)
2. Crie um produto de assinatura mensal (R$19,99)
3. Copie as chaves da API
4. Configure no `.env.local`

📖 **Guia completo:** Veja `STRIPE_SETUP.md`

### Personalizar conteúdo

Edite os componentes em `components/`:
- `Header.tsx` - Menu e logo
- `Hero.tsx` - Título e CTA principal
- `Problem.tsx` - Problemas que o app resolve
- `Solution.tsx` - Como funciona
- `Benefits.tsx` - Benefícios principais
- `Subscription.tsx` - Plano e preço
- `Footer.tsx` - Rodapé e links

### Testar pagamentos

Use cartões de teste do Stripe:
- **Sucesso:** 4242 4242 4242 4242
- **Data:** Qualquer data futura
- **CVC:** Qualquer 3 dígitos

## 📦 Deploy

### Vercel (Recomendado)

1. Push para GitHub
2. Importe em [vercel.com](https://vercel.com)
3. Configure as variáveis de ambiente
4. Deploy!

## 🆘 Problemas Comuns

### Erro: "Stripe key not found"
- Verifique se o `.env.local` existe
- Confirme que as chaves estão corretas
- Reinicie o servidor (`npm run dev`)

### Checkout não funciona
- Verifique se está em Test Mode no Stripe
- Confirme que o Price ID está correto
- Veja o console do navegador para erros

### Estilos não aparecem
- Execute `npm install` novamente
- Limpe o cache: `rm -rf .next`
- Reinicie o servidor

## 📚 Documentação Completa

- `README.md` - Documentação completa do projeto
- `STRIPE_SETUP.md` - Guia de configuração do Stripe
- [Next.js Docs](https://nextjs.org/docs)
- [Stripe Docs](https://stripe.com/docs)
- [shadcn/ui Docs](https://ui.shadcn.com)

## 💡 Dicas

- Use o modo Test do Stripe durante desenvolvimento
- Teste em diferentes dispositivos (mobile/desktop)
- Verifique o console do navegador para erros
- Use as ferramentas de desenvolvedor do Stripe

## 🎨 Customização Rápida

### Mudar cores
Edite as cores nos componentes:
- Primária: `#0F1C3F`
- Secundária: `#365DF0`
- Accent: `#EAF2FF`

### Mudar preço
1. Atualize o preço no Stripe Dashboard
2. Atualize o texto nos componentes `Hero.tsx` e `Subscription.tsx`

### Adicionar seções
Crie um novo componente em `components/` e importe em `app/page.tsx`

## ✅ Checklist de Lançamento

- [ ] Configurar Stripe em modo Live
- [ ] Atualizar variáveis de ambiente de produção
- [ ] Testar fluxo completo de pagamento
- [ ] Configurar domínio personalizado
- [ ] Adicionar Google Analytics (opcional)
- [ ] Testar em mobile e desktop
- [ ] Verificar SEO (meta tags)
- [ ] Configurar webhooks do Stripe
- [ ] Testar página de obrigado
- [ ] Backup das chaves da API

Pronto! 🎉
