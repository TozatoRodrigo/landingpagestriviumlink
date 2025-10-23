# Configuração do Stripe

Guia passo a passo para configurar os pagamentos com Stripe.

## 1. Criar conta no Stripe

1. Acesse [https://stripe.com](https://stripe.com)
2. Clique em "Sign up" e crie sua conta
3. Complete o cadastro da empresa

## 2. Criar o produto de assinatura

1. No Dashboard do Stripe, vá em **Products** → **Add product**
2. Preencha:
   - **Name:** Strivium - Plano de Lançamento
   - **Description:** Acesso completo ao app Strivium
   - **Pricing model:** Standard pricing
   - **Price:** R$ 19,99
   - **Billing period:** Monthly
   - **Currency:** BRL (Real brasileiro)
3. Clique em **Save product**
4. **Copie o Price ID** (começa com `price_...`)

## 3. Obter as chaves da API

1. No Dashboard, vá em **Developers** → **API keys**
2. Você verá duas chaves:
   - **Publishable key** (começa com `pk_test_...`)
   - **Secret key** (começa com `sk_test_...`)
3. Copie ambas as chaves

## 4. Configurar no projeto

Edite o arquivo `.env.local` e adicione:

```env
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_sua_chave_aqui
STRIPE_SECRET_KEY=sk_test_sua_chave_aqui
STRIPE_PRICE_ID=price_seu_price_id_aqui
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 5. Testar pagamentos

### Modo de teste (Test mode)

Use estes cartões de teste:

- **Sucesso:** 4242 4242 4242 4242
- **Falha:** 4000 0000 0000 0002
- **3D Secure:** 4000 0027 6000 3184

**Dados adicionais:**
- **Data de validade:** Qualquer data futura (ex: 12/34)
- **CVC:** Qualquer 3 dígitos (ex: 123)
- **CEP:** Qualquer CEP válido (ex: 12345-678)

### Testar o fluxo completo

1. Execute o projeto: `npm run dev`
2. Acesse: http://localhost:3000
3. Clique em "Assinar agora"
4. Use um cartão de teste
5. Complete o pagamento
6. Você será redirecionado para `/obrigado`

## 6. Verificar assinaturas

1. No Dashboard do Stripe, vá em **Payments** → **Subscriptions**
2. Você verá todas as assinaturas criadas
3. Clique em uma assinatura para ver detalhes

## 7. Webhooks (Opcional)

Para receber notificações de eventos (pagamento confirmado, cancelamento, etc.):

1. No Dashboard, vá em **Developers** → **Webhooks**
2. Clique em **Add endpoint**
3. URL do endpoint: `https://seu-dominio.com/api/webhook`
4. Selecione os eventos:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`
5. Copie o **Signing secret** (começa com `whsec_...`)
6. Adicione ao `.env.local`:
   ```env
   STRIPE_WEBHOOK_SECRET=whsec_seu_secret_aqui
   ```

## 8. Modo produção (Live mode)

Quando estiver pronto para aceitar pagamentos reais:

1. No Dashboard, alterne de **Test mode** para **Live mode** (canto superior direito)
2. Crie um novo produto com o mesmo preço
3. Copie as novas chaves (começam com `pk_live_...` e `sk_live_...`)
4. Atualize o `.env.local` com as chaves de produção
5. **IMPORTANTE:** Nunca commite as chaves de produção no Git!

## 9. Configurações adicionais

### Personalizar checkout

No Dashboard, vá em **Settings** → **Branding**:
- Adicione o logo da Strivium
- Configure as cores da marca
- Personalize o email de confirmação

### Configurar impostos

Se necessário, configure impostos em **Settings** → **Tax settings**

### Configurar emails

Personalize os emails automáticos em **Settings** → **Emails**

## 🔒 Segurança

- ✅ Nunca exponha a `STRIPE_SECRET_KEY` no frontend
- ✅ Use HTTPS em produção
- ✅ Valide webhooks com o signing secret
- ✅ Mantenha as chaves em variáveis de ambiente
- ❌ Nunca commite `.env.local` no Git

## 📚 Recursos

- [Documentação Stripe](https://stripe.com/docs)
- [Stripe Testing](https://stripe.com/docs/testing)
- [Stripe Checkout](https://stripe.com/docs/payments/checkout)
- [Stripe Subscriptions](https://stripe.com/docs/billing/subscriptions/overview)
