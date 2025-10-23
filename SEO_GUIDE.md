# Guia de SEO - Strivium Landing Page

Otimizações para melhorar o posicionamento nos mecanismos de busca.

## 1. Meta Tags (Já implementado)

O arquivo `app/layout.tsx` já possui meta tags básicas. Para melhorar:

```tsx
export const metadata: Metadata = {
  title: "Strivium - Comunicação Médica Inteligente | R$19,99/mês",
  description: "Comunicação médica sem ruídos, mais tempo para o paciente. Reduza erros, otimize plantões e melhore o cuidado. Assine por R$19,99/mês.",
  keywords: ["comunicação médica", "app médico", "plantão médico", "saúde digital", "healthtech"],
  authors: [{ name: "Strivium Healthtech" }],
  openGraph: {
    title: "Strivium - Comunicação Médica Inteligente",
    description: "Comunicação médica sem ruídos, mais tempo para o paciente",
    url: "https://strivium.com.br",
    siteName: "Strivium",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Strivium - Comunicação Médica Inteligente",
      },
    ],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Strivium - Comunicação Médica Inteligente",
    description: "Comunicação médica sem ruídos, mais tempo para o paciente",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "seu-codigo-de-verificacao-aqui",
  },
};
```

## 2. Criar sitemap.xml

Crie `app/sitemap.ts`:

```tsx
import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://strivium.com.br',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      url: 'https://strivium.com.br/obrigado',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];
}
```

## 3. Criar robots.txt

Crie `app/robots.ts`:

```tsx
import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/obrigado/'],
    },
    sitemap: 'https://strivium.com.br/sitemap.xml',
  };
}
```

## 4. Adicionar Schema.org (JSON-LD)

Crie `components/StructuredData.tsx`:

```tsx
export default function StructuredData() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Strivium',
    applicationCategory: 'HealthApplication',
    operatingSystem: 'iOS, Android',
    offers: {
      '@type': 'Offer',
      price: '19.99',
      priceCurrency: 'BRL',
      priceValidUntil: '2025-12-31',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.8',
      ratingCount: '150',
    },
    description: 'Comunicação médica inteligente para profissionais de saúde',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
```

Adicione em `app/layout.tsx`:

```tsx
import StructuredData from '@/components/StructuredData';

export default function RootLayout({ children }) {
  return (
    <html>
      <head>
        <StructuredData />
      </head>
      <body>{children}</body>
    </html>
  );
}
```

## 5. Otimizar imagens

### Criar Open Graph image

Crie uma imagem `public/og-image.png` com:
- Dimensões: 1200x630px
- Logo da Strivium
- Texto: "Comunicação Médica Inteligente"
- Cores da marca (#0F1C3F, #365DF0)

### Adicionar favicon

Crie `app/favicon.ico` ou use:

```tsx
// app/icon.tsx
import { ImageResponse } from 'next/og';

export const size = {
  width: 32,
  height: 32,
};

export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 24,
          background: '#0F1C3F',
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          borderRadius: '50%',
        }}
      >
        S
      </div>
    ),
    {
      ...size,
    }
  );
}
```

## 6. Melhorar performance

### Lazy loading de imagens

Use o componente `Image` do Next.js:

```tsx
import Image from 'next/image';

<Image
  src="/hero-image.png"
  alt="Strivium App"
  width={500}
  height={500}
  priority // Para imagens above the fold
  loading="lazy" // Para imagens below the fold
/>
```

### Otimizar fontes

Já implementado com `next/font/google`.

### Minificar CSS/JS

Next.js faz isso automaticamente em produção.

## 7. Conteúdo otimizado

### Títulos hierárquicos

Certifique-se de usar H1, H2, H3 corretamente:

```tsx
// Apenas um H1 por página
<h1>Strivium é tecnologia pensada para médicos</h1>

// H2 para seções principais
<h2>Por que escolher Strivium?</h2>

// H3 para subsecções
<h3>Menos erros e interrupções</h3>
```

### Texto alternativo em imagens

```tsx
<Image
  src="/doctor.png"
  alt="Médico usando o app Strivium em smartphone durante plantão"
  width={500}
  height={500}
/>
```

### Links internos

Adicione links internos relevantes:

```tsx
<Link href="#beneficios">Veja os benefícios</Link>
<Link href="#como-funciona">Como funciona</Link>
```

## 8. URLs amigáveis

Já implementado com Next.js:
- `/` - Home
- `/obrigado` - Página de confirmação

## 9. Velocidade da página

### Verificar performance

Use ferramentas:
- [Google PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)
- [WebPageTest](https://www.webpagetest.org/)

### Otimizações

```tsx
// next.config.ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  compress: true,
  poweredByHeader: false,
};

export default nextConfig;
```

## 10. Mobile-first

Já implementado com Tailwind CSS responsivo:

```tsx
// Mobile first
<div className="text-2xl sm:text-3xl lg:text-4xl">
  Título responsivo
</div>
```

## 11. Acessibilidade (A11y)

### ARIA labels

```tsx
<button aria-label="Assinar plano Strivium por R$19,99 por mês">
  Assinar agora
</button>
```

### Contraste de cores

Certifique-se de que o contraste atende WCAG 2.1:
- Texto normal: mínimo 4.5:1
- Texto grande: mínimo 3:1

### Navegação por teclado

Teste navegação com Tab e Enter.

## 12. Google Search Console

1. Acesse [Google Search Console](https://search.google.com/search-console)
2. Adicione sua propriedade
3. Verifique propriedade via DNS ou HTML
4. Envie o sitemap: `https://strivium.com.br/sitemap.xml`

### Verificar indexação

```bash
site:strivium.com.br
```

## 13. Palavras-chave alvo

Principais palavras-chave:
- Comunicação médica
- App para médicos
- Plantão médico
- Repasse médico
- Healthtech Brasil
- Tecnologia médica
- App saúde
- Comunicação hospitalar

### Densidade de palavras-chave

- Título: 1x palavra-chave principal
- Descrição: 1-2x palavra-chave principal
- H1: 1x palavra-chave principal
- Conteúdo: 2-3% de densidade

## 14. Backlinks

Estratégias para conseguir backlinks:
- Publicar em blogs de saúde
- Parcerias com hospitais
- Press releases
- Diretórios de healthtech
- Redes sociais profissionais (LinkedIn)

## 15. Monitoramento

### Ferramentas essenciais

- Google Analytics 4
- Google Search Console
- Hotjar (heatmaps)
- Microsoft Clarity (session recordings)

### Métricas importantes

- **Posição média:** Posição nos resultados de busca
- **CTR:** Taxa de cliques nos resultados
- **Impressões:** Quantas vezes aparece nos resultados
- **Cliques:** Quantos cliques recebe
- **Core Web Vitals:** LCP, FID, CLS

## 16. Conteúdo adicional (Futuro)

Para melhorar SEO a longo prazo:

- Blog com artigos sobre comunicação médica
- Estudos de caso
- Depoimentos de médicos
- FAQ detalhado
- Glossário de termos médicos

## 17. Checklist de SEO

- [ ] Meta tags otimizadas
- [ ] Sitemap.xml criado
- [ ] Robots.txt configurado
- [ ] Schema.org implementado
- [ ] Open Graph image criada
- [ ] Favicon adicionado
- [ ] Imagens otimizadas
- [ ] Títulos hierárquicos corretos
- [ ] URLs amigáveis
- [ ] Mobile-first
- [ ] Performance > 90 no PageSpeed
- [ ] Acessibilidade WCAG 2.1
- [ ] Google Search Console configurado
- [ ] Analytics instalado
- [ ] SSL/HTTPS ativo
- [ ] Conteúdo único e relevante

## 📚 Recursos

- [Google SEO Starter Guide](https://developers.google.com/search/docs/beginner/seo-starter-guide)
- [Next.js SEO](https://nextjs.org/learn/seo/introduction-to-seo)
- [Schema.org](https://schema.org/)
- [Web.dev](https://web.dev/)
