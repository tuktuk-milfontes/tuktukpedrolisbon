# Mapeamento de Imagens por Página

Este documento define um esquema para organizar e referenciar imagens nas páginas do site TukTuk Pedro Lisbon.

## Estrutura de Pastas Recomendada

```
public/
├── images/
│   ├── shared/              # Imagens usadas em TODOS os idiomas
│   │   ├── hero-bg.jpg
│   │   ├── logo.png
│   │   ├── tuk-tuk-main.jpg
│   │   └── ...
│   │
│   ├── pt/                  # Imagens específicas para Português
│   │   ├── passeios/
│   │   │   ├── alfama-mouraria-graca/
│   │   │   │   ├── hero.jpg
│   │   │   │   └── gallery/
│   │   │   │       ├── img1.jpg
│   │   │   │       └── img2.jpg
│   │   │   └── ...
│   │   ├── frota/
│   │   │   └── tuk1.jpg
│   │   └── ...
│   │
│   ├── en/                  # Imagens específicas para Inglês
│   │   ├── tours/
│   │   │   ├── alfama-mouraria-graca/
│   │   │   │   └── hero.jpg
│   │   │   └── ...
│   │   └── ...
│   │
│   ├── es/                  # Imagens específicas para Espanhol
│   │   └── ...
│   │
│   └── fr/                  # Imagens específicas para Francês
│       └── ...
│
└── favicon.ico
```

## Arquivo de Mapeamento: `public/images/mapeamento.json`

Crie este arquivo JSON para registrar todas as imagens e suas localizações:

```json
{
  "páginas": {
    "/": {
      "hero": {
        "imagem": "/images/shared/hero-bg.jpg",
        "alt": "TukTuk Pedro Lisbon - Passeios em Lisboa",
        "dimensoes": "1920x1080"
      },
      "logo": {
        "imagem": "/images/shared/logo.png",
        "alt": "Logo TukTuk Pedro Lisbon"
      }
    },
    "/sobre-nos": {
      "hero": {
        "imagem": "/images/shared/about-hero.jpg",
        "alt": "Sobre nós - TukTuk Pedro Lisbon"
      }
    },
    "/passeios/alfama-mouraria-graca": {
      "hero": {
        "imagem": "/images/pt/passeios/alfama-mouraria-graca/hero.jpg",
        "alt": "Tour Alfama, Mouraria e Graça"
      },
      "gallery": [
        {
          "imagem": "/images/pt/passeios/alfama-mouraria-graca/gallery/img1.jpg",
          "alt": "Vista de Alfama"
        },
        {
          "imagem": "/images/pt/passeios/alfama-mouraria-graca/gallery/img2.jpg",
          "alt": "Castelo de São Jorge"
        }
      ]
    },
    "/frota": {
      "tuk1": {
        "imagem": "/images/pt/frota/tuk1.jpg",
        "alt": "TukTuk número 1"
      }
    },
    "/en/about-us": {
      "hero": {
        "imagem": "/images/en/about-hero.jpg",
        "alt": "About Us - TukTuk Pedro Lisbon"
      }
    },
    "/en/tours/alfama-mouraria-graca": {
      "hero": {
        "imagem": "/images/en/tours/alfama-mouraria-graca/hero.jpg",
        "alt": "Alfama, Mouraria and Graça Tour"
      }
    }
  }
}
```

## Tabela Rápida de Referência

| **Página** | **Localização** | **Imagem (Português)** | **Imagem (Inglês)** | **Imagem (Espanhol)** | **Imagem (Francês)** |
|------------|----------------|------------------------|---------------------|------------------------|----------------------|
| Home | hero | `/images/shared/hero-bg.jpg` | `/images/shared/hero-bg.jpg` | `/images/shared/hero-bg.jpg` | `/images/shared/hero-bg.jpg` |
| Home | logo | `/images/shared/logo.png` | `/images/shared/logo.png` | `/images/shared/logo.png` | `/images/shared/logo.png` |
| Sobre Nós | hero | `/images/pt/sobre-nos/hero.jpg` | `/images/en/about-us/hero.jpg` | `/images/es/sobre-nosotros/hero.jpg` | `/images/fr/a-propos/hero.jpg` |
| Passeios > Alfama | hero | `/images/pt/passeios/alfama-hero.jpg` | `/images/en/tours/alfama-hero.jpg` | `/images/es/paseos/alfama-hero.jpg` | `/images/fr/excursions/alfama-hero.jpg` |
| Passeios > Alfama | galeria | `/images/pt/passeios/alfama/gallery/*` | `/images/en/tours/alfama/gallery/*` | `/images/es/paseos/alfama/galeria/*` | `/images/fr/excursions/alfama/galerie/*` |
| Frota | tuk1 | `/images/pt/frota/tuk1.jpg` | `/images/en/fleet/tuk1.jpg` | `/images/es/flota/tuk1.jpg` | `/images/fr/flotte/tuk1.jpg` |
| Contatos | mapa | `/images/shared/map-lisbon.jpg` | `/images/shared/map-lisbon.jpg` | `/images/shared/map-lisbon.jpg` | `/images/shared/map-lisbon.jpg` |

## Como Usar nas Páginas

### 1. Importar imagens no componente:

```tsx
// Para imagens compartilhadas
const heroImage = "/images/shared/hero-bg.jpg";

// Para imagens específicas por idioma
const tourImage = "/images/pt/passeios/alfama-mouraria-graca/hero.jpg";
```

### 2. Exemplo em um componente React:

```tsx
import { useRouteContext } from '@tanstack/react-router';

export default function TourPage() {
  const { lang } = useRouteContext(); // Supondo que tenha o idioma
  
  // Seleciona a imagem com base no idioma
  const heroImage = lang === 'en' 
    ? '/images/en/tours/alfama-hero.jpg'
    : lang === 'es'
      ? '/images/es/paseos/alfama-hero.jpg'
      : lang === 'fr'
        ? '/images/fr/excursions/alfama-hero.jpg'
        : '/images/pt/passeios/alfama-hero.jpg';

  return (
    <div>
      <img src={heroImage} alt="Tour Alfama" className="w-full h-96 object-cover" />
    </div>
  );
}
```

## Convenções de Nomenclatura

1. **Imagens compartilhadas:** Use nomes genéricos sem idioma
   - `hero-bg.jpg` (não `hero-bg-pt.jpg`)
   - `logo.png`
   - `tuk-tuk-main.jpg`

2. **Imagens específicas por idioma:** Use a estrutura de pastas por idioma
   - `pt/passeios/...`
   - `en/tours/...`
   - `es/paseos/...`
   - `fr/excursions/...`

3. **Imagens de galeria:** Numere sequencialmente
   - `gallery/01.jpg`, `gallery/02.jpg`, etc.

4. **Tamanhos:**
   - Hero: 1920x1080
   - Cards: 400x300
   - Thumbnails: 200x200

## Checklist ao Adicionar Imagens

- [ ] Criar pasta correspondente em `public/images/`
- [ ] Nomear imagem com letras minúsculas e hífens (ex: `alfama-view.jpg`)
- [ ] Comprimir imagem (recomendado: TinyPNG, Squoosh)
- [ ] Adicionar entrada no `mapeamento.json`
- [ ] Adicionar texto alternativo (`alt`) para acessibilidade
- [ ] Testar visualização na página correspondente
