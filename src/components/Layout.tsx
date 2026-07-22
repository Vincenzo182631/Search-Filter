// HTML shell — SEO meta, preconnects, Tailwind (CDN), fonts.
import type { Child } from 'hono/jsx'

interface LayoutProps {
  title: string
  description: string
  image?: string
  children: Child
  bodyClass?: string
}

export const Layout = ({ title, description, image, children, bodyClass }: LayoutProps) => {
  const ogImage =
    image ??
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=70'
  return (
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={ogImage} />
        <meta name="twitter:card" content="summary_large_image" />
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Precompiled Tailwind — self-contained, no runtime CDN dependency. */}
        <link rel="stylesheet" href="/static/tailwind.css" />
      </head>
      <body class={`font-sans text-ink bg-white antialiased ${bodyClass ?? ''}`}>{children}</body>
    </html>
  )
}
