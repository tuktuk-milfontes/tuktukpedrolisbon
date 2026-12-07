# Mapeamento de Imagens por Página - TukTuk Pedro Lisbon

**Guia completo para identificar onde cada imagem deve ser colocada**

Todas as imagens são **compartilhadas entre todos os idiomas** (PT, EN, ES, FR).

---

## 📁 Estrutura de Pastas

```
public/
└── images/
    └── shared/
        ├── hero/
        │   ├── home-hero.jpg           # Hero da página inicial
        │   ├── about-hero.jpg          # Hero da página Sobre Nós
        │   ├── tours-hero.jpg          # Hero da página Passeios
        │   ├── fleet-hero.jpg          # Hero da página Frota
        │   ├── gallery-hero.jpg        # Hero da página Galeria
        │   ├── booking-hero.jpg        # Hero da página Reservas
        │   └── contact-hero.jpg        # Hero da página Contatos
        │
        ├── logo/
        │   └── logo.png                # Logo do site
        │
        ├── passeios/
        │   ├── alfama-mouraria-graca/
        │   │   ├── hero.jpg            # Hero do tour Alfama
        │   │   └── gallery/            # Fotos da galeria do tour Alfama
        │   │       ├── 01.jpg
        │   │       ├── 02.jpg
        │   │       └── 03.jpg
        │   ├── experiencias-especiais/
        │   │   └── hero.jpg            # Hero dos tours especiais
        │   └── personalizados/
        │       └── hero.jpg            # Hero dos tours personalizados
        │
        ├── frota/
        │   ├── tuk1.jpg                # Foto do TukTuk 1
        │   └── tuk2.jpg                # Foto do TukTuk 2
        │
        ├── galeria/
        │   ├── 01.jpg                  # Fotos gerais da galeria
        │   ├── 02.jpg
        │   └── ...
        │
        ├── pedro/
        │   └── pedro.jpg               # Foto do guia Pedro
        │
        ├── maps/
        │   └── lisbon-map.jpg          # Mapa de Lisboa
        │
        └── icons/
            └── favicon.ico            # Favicon do site
```

---

## 🗂️ Referência por Página e Seção

### 🏠 **Página Inicial (`/`, `/en/`, `/es/`, `/fr/`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text (exemplo)** |
|-----------|---------------|------------------------|------------------------|---------------|------------------------|
| **Hero** | Imagem de fundo do cabeçalho principal, com texto sobreposto | `hero` | `/images/shared/hero/home-hero.jpg` | 1920x1080 | "TukTuk Pedro Lisbon - Passeios em Lisboa" |
| **A Experiência** | Seção com texto: "Lisboa a um ritmo só seu. Ruas estreitas, colinas, vistas sobre o Tejo e histórias que só quem vive em Lisboa conhece." | `experience` | `/images/shared/...` | 800x600 | "Experiência autêntica em Lisboa" |
| **Tour em Destaque** | Seção destacando um tour específico (Alfama) com preço e detalhes | `featured` | `/images/shared/passeios/alfama-mouraria-graca/hero.jpg` | 800x600 | "Tour Alfama, Mouraria e Graça" |
| **O Guia** | Seção com foto do Pedro e texto de apresentação | `guide` | `/images/shared/pedro/pedro.jpg` | 400x400 | "Pedro - Guia TukTuk Lisbon" |
| **Galeria (miniatura)** | 6 miniaturas de fotos na seção de galeria | `galleryTuktuk1`, `galleryTuktuk2`, `galleryGuide1`, etc. | `/images/shared/galeria/*` ou pastas específicas | 400x300 | Varia por foto |

---

### 👤 **Página Sobre Nós (`/sobre-nos`, `/en/about-us`, `/es/sobre-nosotros`, `/fr/a-propos`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `aboutHero` | `/images/shared/hero/about-hero.jpg` | 1920x1080 | "Sobre nós - TukTuk Pedro Lisbon" |
| **Nossa História** | Imagem ao lado do texto sobre a história | `aboutStory` | `/images/shared/...` | 800x600 | "Nossa história" |

---

### 🚖 **Página Passeios (`/passeios`, `/en/tours`, `/es/paseos`, `/fr/excursions`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `toursHero` | `/images/shared/hero/tours-hero.jpg` | 1920x1080 | "Nossos passeios em Lisboa" |

---

### 📍 **Página Tour Alfama (`/passeios/alfama-mouraria-graca`, `/en/tours/alfama-mouraria-graca`, etc.)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho do tour | `tourAlfamaHero` | `/images/shared/passeios/alfama-mouraria-graca/hero.jpg` | 1920x1080 | "Tour Alfama, Mouraria e Graça" |
| **Galeria** | Fotos do tour | `galleryLisbon1`, `galleryLisbon2`, `galleryLisbon3`, `galleryViews1`, `galleryViews2` | `/images/shared/passeios/alfama-mouraria-graca/gallery/*` | 800x600 | Varia por foto |

---

### 🚗 **Página Frota (`/frota`, `/en/fleet`, `/es/flota`, `/fr/flotte`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `fleetHero` | `/images/shared/hero/fleet-hero.jpg` | 1920x1080 | "Nossa frota de TukTuks" |
| **Interior** | Foto do interior do TukTuk | `fleetInterior` | `/images/shared/frota/interior.jpg` | 800x600 | "Interior do TukTuk" |
| **TukTuk 1** | Foto do TukTuk principal | - | `/images/shared/frota/tuk1.jpg` | 800x600 | "TukTuk Pedro 1" |
| **TukTuk 2** | Foto do segundo TukTuk | - | `/images/shared/frota/tuk2.jpg` | 800x600 | "TukTuk Pedro 2" |

---

### 🖼️ **Página Galeria (`/galeria`, `/en/gallery`, `/es/galeria`, `/fr/galerie`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `pageGalleryHero` | `/images/shared/hero/gallery-hero.jpg` | 1920x1080 | "Galeria de fotos" |

**Categorias da Galeria:**

| **Categoria** | **Slots** | **Descrição** | **Arquivos** |
|--------------|-----------|---------------|--------------|
| **O nosso TukTuk** | `galleryTuktuk1`, `galleryTuktuk2` | Fotos dos veículos | `/images/shared/galeria/tuktuk-*.jpg` ou `/images/shared/frota/*` |
| **O nosso guia** | `galleryGuide1`, `galleryGuide2` | Fotos do Pedro | `/images/shared/pedro/*.jpg` |
| **Lisboa histórica** | `galleryLisbon1`, `galleryLisbon2`, `galleryLisbon3` | Fotos de locais históricos | `/images/shared/galeria/lisbon-*.jpg` |
| **Miradouros** | `galleryViews1`, `galleryViews2` | Fotos de miradouros | `/images/shared/galeria/views-*.jpg` |
| **Experiências e passageiros** | `galleryGuests1`, `galleryGuests2` | Fotos de clientes | `/images/shared/galeria/guests-*.jpg` |

---

### ⭐ **Página Avaliações (`/avaliacoes`, `/en/reviews`, `/es/resenas`, `/fr/avis`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `pageReviewsHero` | `/images/shared/hero/reviews-hero.jpg` | 1920x1080 | "Avaliações de clientes" |

---

### 📅 **Página Reservas (`/reservas`, `/en/booking`, `/es/reservas`, `/fr/reservation`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `pageBookingHero` | `/images/shared/hero/booking-hero.jpg` | 1920x1080 | "Faça sua reserva" |

---

### 📞 **Página Contatos (`/contactos`, `/en/contact`, `/es/contacto`, `/fr/contact`)**

| **Seção** | **Descrição** | **Slot no images.ts** | **Arquivo de Imagem** | **Dimensões** | **Alt Text** |
|-----------|---------------|------------------------|------------------------|---------------|--------------|
| **Hero** | Imagem de fundo do cabeçalho | `pageContactHero` | `/images/shared/hero/contact-hero.jpg` | 1920x1080 | "Entre em contacto" |
| **Mapa** | Mapa de Lisboa | - | `/images/shared/maps/lisbon-map.jpg` | 1200x800 | "Mapa de Lisboa - Localização" |

---

## 📋 **Arquivo de Configuração: `src/lib/images.ts`**

Este é o arquivo **central** que controla todas as imagens do site. Cada chave (slot) deve ser preenchida com o caminho da imagem.

**Exemplo de como preencher:**

```typescript
export const photos = {
  /* Home */
  hero: "/images/shared/hero/home-hero.jpg",
  experience: "/images/shared/...",
  featured: "/images/shared/passeios/alfama-mouraria-graca/hero.jpg",
  guide: "/images/shared/pedro/pedro.jpg",

  /* About */
  aboutHero: "/images/shared/hero/about-hero.jpg",
  aboutStory: "/images/shared/...",

  /* Tours */
  toursHero: "/images/shared/hero/tours-hero.jpg",
  tourAlfamaHero: "/images/shared/passeios/alfama-mouraria-graca/hero.jpg",
  tourCustomHero: "/images/shared/passeios/personalizados/hero.jpg",
  tourSpecialHero: "/images/shared/passeios/experiencias-especiais/hero.jpg",

  /* Fleet */
  fleetHero: "/images/shared/hero/fleet-hero.jpg",
  fleetInterior: "/images/shared/...",

  /* Gallery */
  galleryTuktuk1: "/images/shared/frota/tuk1.jpg",
  galleryTuktuk2: "/images/shared/frota/tuk2.jpg",
  galleryGuide1: "/images/shared/pedro/pedro.jpg",
  galleryGuide2: "/images/shared/...",
  galleryLisbon1: "/images/shared/passeios/alfama-mouraria-graca/gallery/01.jpg",
  galleryLisbon2: "/images/shared/passeios/alfama-mouraria-graca/gallery/02.jpg",
  galleryLisbon3: "/images/shared/passeios/alfama-mouraria-graca/gallery/03.jpg",
  galleryViews1: "/images/shared/galeria/...",
  galleryViews2: "/images/shared/galeria/...",
  galleryGuests1: "/images/shared/galeria/...",
  galleryGuests2: "/images/shared/galeria/...",

  /* Page headers */
  pageGalleryHero: "/images/shared/hero/gallery-hero.jpg",
  pageReviewsHero: "/images/shared/hero/reviews-hero.jpg",
  pageBookingHero: "/images/shared/hero/booking-hero.jpg",
  pageContactHero: "/images/shared/hero/contact-hero.jpg",
};
```

---

## 📌 **Resumo Rápido: Slots por Página**

| **Página** | **Slots de Imagem** |
|------------|---------------------|
| **Home** | `hero`, `experience`, `featured`, `guide` + slots de galeria |
| **Sobre Nós** | `aboutHero`, `aboutStory` |
| **Passeios** | `toursHero` |
| **Tour Alfama** | `tourAlfamaHero` + slots de galeria |
| **Tour Personalizado** | `tourCustomHero` |
| **Tour Especial** | `tourSpecialHero` |
| **Frota** | `fleetHero`, `fleetInterior` |
| **Galeria** | `pageGalleryHero` + todos os slots de galeria |
| **Avaliações** | `pageReviewsHero` |
| **Reservas** | `pageBookingHero` |
| **Contatos** | `pageContactHero` |

---

## 💡 **Como Usar Este Guia**

1. **Identifique a página** (ex: Página Inicial)
2. **Encontre a seção** na tabela (ex: "A Experiência")
3. **Veja o slot correspondente** (ex: `experience`)
4. **Coloque a imagem** em `public/images/shared/` (ou subpasta adequada)
5. **Atualize o `images.ts`** com o caminho da imagem

---

## 🎯 **Checklist Completo**

- [ ] Colocar imagem na pasta correta em `public/images/shared/`
- [ ] Nomear com letras minúsculas e hífen (ex: `home-hero.jpg`)
- [ ] Comprimir a imagem (TinyPNG, Squoosh)
- [ ] Atualizar o slot correspondente em `src/lib/images.ts`
- [ ] Usar dimensões recomendadas
- [ ] Adicionar texto alternativo (`alt`) adequado
- [ ] Testar visualização na página
- [ ] Verificar performance (tamanho do arquivo < 500KB)

---

## 📊 **Tamanhos Recomendados**

| **Tipo** | **Dimensões** | **Formato** | **Tamanho Máximo** |
|----------|--------------|-------------|-------------------|
| Hero | 1920x1080 | .jpg ou .webp | 500KB |
| Logo | 300x150 | .png | 200KB |
| Cards/Seções | 800x600 | .jpg ou .webp | 300KB |
| Galeria | 800x600 | .jpg ou .webp | 400KB |
| Thumbnails | 400x300 | .jpg ou .webp | 150KB |
| Mapa | 1200x800 | .jpg | 600KB |
| Foto do guia | 400x400 | .jpg | 200KB |

---

## 🛠️ **Ferramentas Recomendadas**

- **Compressão:** [TinyPNG](https://tinypng.com/), [Squoosh](https://squoosh.app/)
- **Edição:** [Photopea](https://www.photopea.com/) (grátis, online)
- **Conversão para WebP:** [WebP Converter](https://webp-converter.com/)
- **Otimização:** [ImageOptim](https://imageoptim.com/) (Mac)

---

## 📝 **Notas Importantes**

1. **Todas as imagens são compartilhadas** entre os 4 idiomas (PT, EN, ES, FR)
2. **Apenas os textos (alt) mudam** entre os idiomas
3. **O arquivo `images.ts` é central** - atualize lá para as imagens aparecerem
4. **As pastas são apenas para organização** - você pode colocar todas as imagens em `shared/` ou criar subpastas
5. **Se uma imagem não aparece**, verifique se o caminho em `images.ts` está correto
