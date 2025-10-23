# ✅ Checklist de Lançamento - Strivium Landing Page

Use este checklist para garantir que tudo está pronto antes do lançamento.

## 🔧 Configuração Inicial

### Ambiente de Desenvolvimento
- [ ] Node.js 18+ instalado
- [ ] Dependências instaladas (`npm install`)
- [ ] Projeto rodando localmente (`npm run dev`)
- [ ] Sem erros no console do navegador
- [ ] Sem erros no terminal

### Variáveis de Ambiente
- [ ] Arquivo `.env.local` criado
- [ ] `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` configurada
- [ ] `STRIPE_SECRET_KEY` configurada
- [ ] `STRIPE_PRICE_ID` configurada
- [ ] `NEXT_PUBLIC_APP_URL` configurada
- [ ] Arquivo `.env.local` no `.gitignore`

## 💳 Stripe

### Configuração Básica
- [ ] Conta Stripe criada
- [ ] Produto criado (Strivium - Plano de Lançamento)
- [ ] Preço configurado (R$19,99/mês)
- [ ] Price ID copiado
- [ ] Chaves da API copiadas (Test mode)
- [ ] Checkout testado com cartão de teste
- [ ] Redirecionamento para `/obrigado` funcionando
- [ ] Redirecionamento de cancelamento funcionando

### Modo Produção
- [ ] Alternar para Live mode no Stripe
- [ ] Criar novo produto em Live mode
- [ ] Copiar novas chaves (pk_live_ e sk_live_)
- [ ] Atualizar `.env.local` com chaves Live
- [ ] Testar checkout em produção
- [ ] Configurar webhooks (opcional)

### Webhooks (Opcional)
- [ ] Endpoint criado no Stripe Dashboard
- [ ] URL configurada: `https://seu-dominio.com/api/webhook`
- [ ] Eventos selecionados
- [ ] Signing secret copiado
- [ ] Webhook testado

## 🎨 Design e Conteúdo

### Textos
- [ ] Todos os textos revisados
- [ ] Sem erros de português
- [ ] Preço correto (R$19,99/mês)
- [ ] Links funcionando
- [ ] Email de contato correto
- [ ] Informações da empresa corretas

### Imagens
- [ ] Logo da Strivium adicionado
- [ ] Favicon criado
- [ ] Open Graph image criada (1200x630px)
- [ ] Imagens otimizadas (WebP/AVIF)
- [ ] Alt text em todas as imagens
- [ ] Ilustrações médicas adicionadas (opcional)

### Cores e Tipografia
- [ ] Cores da marca aplicadas (#0F1C3F, #365DF0, #EAF2FF)
- [ ] Fonte Inter carregando corretamente
- [ ] Contraste de cores adequado (WCAG 2.1)
- [ ] Estilos consistentes em todas as seções

## 📱 Responsividade

### Mobile
- [ ] Testado em iPhone (Safari)
- [ ] Testado em Android (Chrome)
- [ ] Menu mobile funcionando
- [ ] Botões clicáveis (tamanho adequado)
- [ ] Textos legíveis
- [ ] Imagens carregando
- [ ] Checkout funcionando

### Tablet
- [ ] Testado em iPad
- [ ] Layout adaptado
- [ ] Navegação funcionando

### Desktop
- [ ] Testado em Chrome
- [ ] Testado em Safari
- [ ] Testado em Firefox
- [ ] Testado em Edge
- [ ] Layout em diferentes resoluções (1920px, 1366px, 1024px)

## ⚡ Performance

### Otimizações
- [ ] Build de produção criado (`npm run build`)
- [ ] Sem erros no build
- [ ] Imagens otimizadas
- [ ] Fontes otimizadas
- [ ] CSS minificado
- [ ] JavaScript minificado

### Métricas
- [ ] PageSpeed Insights > 90 (Mobile)
- [ ] PageSpeed Insights > 90 (Desktop)
- [ ] Lighthouse Performance > 90
- [ ] Lighthouse Accessibility > 90
- [ ] Lighthouse Best Practices > 90
- [ ] Lighthouse SEO > 90
- [ ] Core Web Vitals aprovados (LCP, FID, CLS)

### Ferramentas de Teste
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] [GTmetrix](https://gtmetrix.com/)
- [ ] [WebPageTest](https://www.webpagetest.org/)

## 🔍 SEO

### Meta Tags
- [ ] Title otimizado
- [ ] Description otimizada
- [ ] Keywords relevantes
- [ ] Open Graph tags
- [ ] Twitter Card tags
- [ ] Canonical URL
- [ ] Robots meta tag

### Conteúdo
- [ ] Apenas um H1 por página
- [ ] Hierarquia de títulos correta (H1 → H2 → H3)
- [ ] URLs amigáveis
- [ ] Links internos funcionando
- [ ] Alt text em imagens
- [ ] Sitemap.xml criado
- [ ] Robots.txt configurado
- [ ] Schema.org implementado (opcional)

### Indexação
- [ ] Google Search Console configurado
- [ ] Propriedade verificada
- [ ] Sitemap enviado
- [ ] Indexação solicitada
- [ ] Sem erros de rastreamento

## 🔒 Segurança

### SSL/HTTPS
- [ ] Certificado SSL instalado
- [ ] HTTPS ativo
- [ ] Redirecionamento HTTP → HTTPS
- [ ] Sem conteúdo misto (mixed content)

### Variáveis de Ambiente
- [ ] Chaves sensíveis em variáveis de ambiente
- [ ] `.env.local` não commitado
- [ ] Chaves de produção diferentes das de teste
- [ ] Variáveis configuradas no Vercel/host

### Segurança Geral
- [ ] Dependências atualizadas
- [ ] Sem vulnerabilidades (`npm audit`)
- [ ] Headers de segurança configurados
- [ ] CORS configurado (se necessário)

## 📊 Analytics

### Google Analytics
- [ ] Conta GA4 criada
- [ ] Measurement ID copiado
- [ ] Script instalado
- [ ] Testado em tempo real
- [ ] Eventos personalizados configurados
- [ ] Conversões configuradas

### Eventos Importantes
- [ ] Clique em "Assinar agora"
- [ ] Conversão de assinatura
- [ ] Scroll em seções
- [ ] Cliques em links do footer

### LGPD
- [ ] Banner de cookies implementado (opcional)
- [ ] Política de Privacidade criada
- [ ] Termos de Uso criados
- [ ] Opt-out disponível

## 🚀 Deploy

### Preparação
- [ ] Código commitado no Git
- [ ] Repositório no GitHub/GitLab
- [ ] Branch main atualizada
- [ ] Sem arquivos sensíveis commitados
- [ ] `.gitignore` configurado

### Vercel (Recomendado)
- [ ] Conta Vercel criada
- [ ] Projeto importado
- [ ] Variáveis de ambiente configuradas
- [ ] Build bem-sucedido
- [ ] Preview funcionando
- [ ] Deploy em produção realizado

### Domínio
- [ ] Domínio registrado
- [ ] DNS configurado
- [ ] Domínio conectado ao Vercel
- [ ] SSL automático ativo
- [ ] Domínio principal definido
- [ ] Redirecionamento www configurado

### Pós-Deploy
- [ ] Site acessível via domínio
- [ ] HTTPS funcionando
- [ ] Checkout funcionando em produção
- [ ] Emails de confirmação chegando
- [ ] Sem erros no console
- [ ] Sem erros no Vercel logs

## 🧪 Testes Finais

### Fluxo Completo
- [ ] Acessar home page
- [ ] Navegar por todas as seções
- [ ] Clicar em "Assinar agora"
- [ ] Preencher dados do cartão
- [ ] Completar pagamento
- [ ] Verificar redirecionamento para `/obrigado`
- [ ] Verificar email de confirmação
- [ ] Verificar assinatura no Stripe Dashboard

### Testes de Erro
- [ ] Testar cartão recusado
- [ ] Testar cancelamento do checkout
- [ ] Testar sem conexão
- [ ] Testar em modo anônimo

### Acessibilidade
- [ ] Navegação por teclado (Tab)
- [ ] Leitores de tela (VoiceOver/NVDA)
- [ ] Contraste de cores
- [ ] Tamanho de fonte legível
- [ ] Foco visível em elementos interativos

## 📱 Marketing

### Redes Sociais
- [ ] Página no Facebook criada
- [ ] Perfil no Instagram criado
- [ ] Perfil no LinkedIn criado
- [ ] Posts de lançamento preparados
- [ ] Hashtags definidas

### Email Marketing
- [ ] Lista de emails preparada
- [ ] Email de lançamento criado
- [ ] Assinatura de email configurada
- [ ] Newsletter configurada (opcional)

### Conteúdo
- [ ] Press release preparado
- [ ] Materiais de divulgação criados
- [ ] Vídeo demo gravado (opcional)
- [ ] Screenshots preparados

## 📈 Monitoramento

### Ferramentas
- [ ] Google Analytics configurado
- [ ] Google Search Console configurado
- [ ] Stripe Dashboard monitorado
- [ ] Vercel Analytics ativo
- [ ] Uptime monitoring configurado (opcional)

### Métricas para Acompanhar
- [ ] Visitantes únicos
- [ ] Taxa de conversão
- [ ] Origem do tráfego
- [ ] Páginas mais visitadas
- [ ] Taxa de rejeição
- [ ] Tempo na página
- [ ] Assinaturas confirmadas
- [ ] Receita mensal

## 🆘 Plano de Contingência

### Problemas Comuns
- [ ] Documentação de troubleshooting criada
- [ ] Contato de suporte definido
- [ ] Backup do código disponível
- [ ] Rollback plan definido

### Suporte
- [ ] Email de suporte configurado
- [ ] FAQ criado
- [ ] Chatbot configurado (opcional)
- [ ] Horário de atendimento definido

## ✅ Aprovação Final

### Revisão
- [ ] Revisão técnica completa
- [ ] Revisão de design completa
- [ ] Revisão de conteúdo completa
- [ ] Revisão jurídica (se necessário)
- [ ] Aprovação do cliente/stakeholder

### Lançamento
- [ ] Data de lançamento definida
- [ ] Horário de lançamento definido
- [ ] Equipe notificada
- [ ] Comunicado de lançamento preparado

---

## 🎉 Pós-Lançamento

### Primeiras 24 horas
- [ ] Monitorar métricas em tempo real
- [ ] Verificar erros no console
- [ ] Responder feedback inicial
- [ ] Ajustar conforme necessário

### Primeira semana
- [ ] Analisar taxa de conversão
- [ ] Identificar pontos de melhoria
- [ ] Coletar feedback dos usuários
- [ ] Otimizar baseado em dados

### Primeiro mês
- [ ] Relatório de performance
- [ ] Análise de ROI
- [ ] Planejamento de melhorias
- [ ] Expansão de funcionalidades

---

**Dica:** Imprima este checklist e marque cada item conforme completa!

**Status:** [ ] Pronto para lançamento 🚀
