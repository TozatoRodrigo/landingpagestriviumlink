# Configuração do Google Analytics

Guia para adicionar Google Analytics 4 (GA4) à landing page.

## 1. Criar propriedade no Google Analytics

1. Acesse [Google Analytics](https://analytics.google.com)
2. Clique em **Admin** (engrenagem no canto inferior esquerdo)
3. Clique em **Create Property**
4. Preencha:
   - **Property name:** Strivium Landing Page
   - **Time zone:** Brazil (GMT-3)
   - **Currency:** Brazilian Real (R$)
5. Clique em **Next**
6. Preencha as informações do negócio
7. Clique em **Create**
8. Aceite os termos de serviço

## 2. Obter o Measurement ID

1. Em **Admin** → **Data Streams**
2. Clique em **Add stream** → **Web**
3. Preencha:
   - **Website URL:** https://seu-dominio.com
   - **Stream name:** Strivium Landing
4. Clique em **Create stream**
5. **Copie o Measurement ID** (formato: `G-XXXXXXXXXX`)

## 3. Instalar no projeto

### Opção 1: Google Tag Manager (Recomendado)

Instale o pacote:
```bash
npm install @next/third-parties
```

Edite `app/layout.tsx` e adicione:

```tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
        <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      </body>
    </html>
  )
}
```

### Opção 2: Script direto

Edite `app/layout.tsx` e adicione no `<head>`:

```tsx
import Script from 'next/script'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR">
      <head>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XXXXXXXXXX');
          `}
        </Script>
      </head>
      <body>{children}</body>
    </html>
  )
}
```

## 4. Configurar variável de ambiente

Adicione ao `.env.local`:
```env
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
```

Use no código:
```tsx
<GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID!} />
```

## 5. Rastrear eventos personalizados

### Clique no botão de assinatura

Edite `components/Hero.tsx` e `components/Subscription.tsx`:

```tsx
const handleCheckout = async () => {
  // Rastrear evento
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', 'click_subscribe', {
      event_category: 'engagement',
      event_label: 'Subscribe Button',
      value: 19.99
    });
  }

  // Código existente do checkout...
};
```

### Conversão de assinatura

Edite `app/obrigado/page.tsx`:

```tsx
'use client';

import { useEffect } from 'react';

export default function ObrigadoPage() {
  useEffect(() => {
    // Rastrear conversão
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('event', 'purchase', {
        transaction_id: Date.now().toString(),
        value: 19.99,
        currency: 'BRL',
        items: [{
          item_id: 'strivium_subscription',
          item_name: 'Strivium Subscription',
          price: 19.99,
          quantity: 1
        }]
      });
    }
  }, []);

  // Resto do componente...
}
```

## 6. Eventos importantes para rastrear

### Navegação
```tsx
gtag('event', 'page_view', {
  page_title: 'Benefícios',
  page_location: window.location.href,
  page_path: window.location.pathname
});
```

### Scroll
```tsx
gtag('event', 'scroll', {
  event_category: 'engagement',
  event_label: 'Scrolled to Benefits'
});
```

### Clique em links
```tsx
gtag('event', 'click', {
  event_category: 'engagement',
  event_label: 'Footer Link - Privacy Policy'
});
```

## 7. Configurar metas no GA4

1. No Google Analytics, vá em **Admin** → **Events**
2. Clique em **Create event**
3. Configure eventos personalizados:
   - `click_subscribe` - Clique no botão de assinatura
   - `purchase` - Conversão de assinatura
   - `scroll_benefits` - Scroll até benefícios

4. Marque eventos como conversões:
   - Vá em **Admin** → **Conversions**
   - Clique em **New conversion event**
   - Adicione `purchase`

## 8. Testar implementação

### Modo de depuração

Adicione ao código:
```tsx
gtag('config', 'G-XXXXXXXXXX', {
  debug_mode: true
});
```

### Verificar em tempo real

1. No Google Analytics, vá em **Reports** → **Realtime**
2. Abra seu site em outra aba
3. Navegue pela página
4. Verifique se os eventos aparecem em tempo real

### Extensão do Chrome

Instale: [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger)

## 9. LGPD / Consentimento de Cookies

Para estar em conformidade com a LGPD, adicione um banner de cookies:

```bash
npm install react-cookie-consent
```

Edite `app/layout.tsx`:

```tsx
import CookieConsent from 'react-cookie-consent';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <CookieConsent
          location="bottom"
          buttonText="Aceitar"
          declineButtonText="Recusar"
          enableDeclineButton
          onAccept={() => {
            // Ativar GA4
            if (typeof window !== 'undefined' && (window as any).gtag) {
              (window as any).gtag('consent', 'update', {
                analytics_storage: 'granted'
              });
            }
          }}
          style={{ background: '#0F1C3F' }}
          buttonStyle={{ background: '#365DF0', color: '#fff', borderRadius: '8px' }}
        >
          Usamos cookies para melhorar sua experiência. Ao continuar navegando, você concorda com nossa Política de Privacidade.
        </CookieConsent>
      </body>
    </html>
  );
}
```

## 10. Relatórios úteis

### Principais métricas para acompanhar:

- **Usuários:** Quantas pessoas visitam
- **Taxa de conversão:** % que assina
- **Origem do tráfego:** De onde vêm os visitantes
- **Páginas mais visitadas:** Quais seções são mais populares
- **Tempo na página:** Quanto tempo ficam
- **Taxa de rejeição:** % que sai sem interagir

### Criar relatórios personalizados:

1. Vá em **Explore** → **Create new exploration**
2. Adicione dimensões e métricas relevantes
3. Salve o relatório

## 📊 Dashboards Recomendados

- **Aquisição:** Como os usuários chegam
- **Engajamento:** Como interagem com a página
- **Conversões:** Quantos assinam
- **Retenção:** Quantos voltam

## 🔒 Privacidade

- ✅ Adicione banner de consentimento de cookies
- ✅ Crie página de Política de Privacidade
- ✅ Permita opt-out do rastreamento
- ✅ Anonimize IPs (GA4 faz isso por padrão)

## 📚 Recursos

- [Google Analytics 4 Docs](https://support.google.com/analytics/answer/10089681)
- [Next.js Analytics](https://nextjs.org/docs/app/building-your-application/optimizing/analytics)
- [LGPD](https://www.gov.br/cidadania/pt-br/acesso-a-informacao/lgpd)
