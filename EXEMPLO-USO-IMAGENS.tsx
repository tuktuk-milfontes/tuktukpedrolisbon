/**
 * EXEMPLO DE COMO USAR IMAGENS NAS PÁGINAS
 * 
 * Este arquivo mostra como referenciar imagens nas páginas do site.
 * Copie o código relevante para os seus componentes.
 */

// ============================================================================
// 1. USANDO IMAGENS DIRETAMENTE (RECOMENDADO PARA IMAGENS ESTÁTICAS)
// ============================================================================

// Exemplo para página inicial (Home)
import type { Route } from '@tanstack/react-router';

export const loader = async () => {
  // pode buscar dados aqui se necessário
  return null;
};

export default function HomePage() {
  return (
    <div>
      {/* Imagem do Hero - compartilhada entre todos os idiomas */}
      <section className="hero">
        <img 
          src="/images/shared/hero-bg.jpg" 
          alt="TukTuk Pedro Lisbon - Passeios em Lisboa" 
          className="w-full h-96 object-cover"
        />
      </section>

      {/* Logo */}
      <header>
        <img 
          src="/images/shared/logo.png" 
          alt="Logo TukTuk Pedro Lisbon"
          className="h-16"
        />
      </header>
    </div>
  );
}


// ============================================================================
// 2. USANDO IMAGENS COM BASE NO IDIOMA (PARA PÁGINAS TRADUZIDAS)
// ============================================================================

import { useRouteContext } from '@tanstack/react-router';

export default function TourDetailPage() {
  // Obtém o idioma da URL
  const { params } = useRouteContext();
  // ou use um hook customizado: const { lang } = useLanguage();
  
  // Define o prefixo do idioma com base na URL
  const getLangPrefix = () => {
    // Se a URL for /en/tours/..., retorno 'en'
    // Se a URL for /es/paseos/..., retorno 'es'
    // Se a URL for /fr/excursions/..., retorno 'fr'
    // Caso contrário, retorno 'pt' (português)
    const path = window.location.pathname;
    if (path.startsWith('/en/')) return 'en';
    if (path.startsWith('/es/')) return 'es';
    if (path.startsWith('/fr/')) return 'fr';
    return 'pt';
  };
  
  const lang = getLangPrefix();

  // Seleciona a imagem com base no idioma
  const getTourImage = () => {
    const images = {
      pt: '/images/pt/passeios/alfama-hero.jpg',
      en: '/images/en/tours/alfama-hero.jpg',
      es: '/images/es/paseos/alfama-hero.jpg',
      fr: '/images/fr/excursions/alfama-hero.jpg',
    };
    return images[lang as keyof typeof images] || images.pt;
  };

  return (
    <div>
      <img 
        src={getTourImage()} 
        alt="Tour Alfama, Mouraria e Graça"
        className="w-full h-96 object-cover"
      />
    </div>
  );
}


// ============================================================================
// 3. USANDO O ARQUIVO DE MAPEAMENTO (ORGANIZADO)
// ============================================================================

// Primeiro, importe o mapeamento (se estiver usando TypeScript)
// type ImageMap = {
//   [page: string]: {
//     [location: string]: {
//       imagem: string;
//       alt: string;
//       dimensoes?: string;
//     };
//   };
// };

// Carrega o mapeamento do arquivo JSON
async function loadImageMap(): Promise<any> {
  try {
    const response = await fetch('/images/mapeamento.json');
    return await response.json();
  } catch {
    // Se falhar, retorna mapeamento vazio
    return { páginas: {} };
  }
}

export default function GalleryPage() {
  // Estado para armazenar o mapeamento
  // const [imageMap, setImageMap] = useState(null);
  
  // Use effect para carregar no cliente
  // useEffect(() => {
  //   loadImageMap().then(setImageMap);
  // }, []);
  
  // Para SSR (Server Side Rendering), passe o mapeamento como prop
  // ou use getStaticProps/getServerSideProps
  
  // Exemplo com dados estáticos (melhor para performance)
  const pagePath = '/galeria';
  const location = 'hero';
  
  // manualmente ou pelo mapeamento
  const imageData = {
    imagem: '/images/shared/gallery-hero.jpg',
    alt: 'Galeria de fotos - TukTuk Pedro Lisbon'
  };

  return (
    <div>
      <img 
        src={imageData.imagem} 
        alt={imageData.alt}
        className="w-full h-96 object-cover"
      />
    </div>
  );
}


// ============================================================================
// 4. COMPONENTE REUTILIZÁVEL PARA IMAGENS
// ============================================================================

interface ImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
}

export function AppImage({ src, alt, className = '', width, height }: ImageProps) {
  return (
    <img 
      src={src}
      alt={alt}
      className={`object-cover ${className}`}
      width={width}
      height={height}
      loading="lazy"  // Carregamento lazy para performance
    />
  );
}

// Uso:
// <AppImage 
//   src="/images/pt/passeios/alfama-hero.jpg" 
//   alt="Tour Alfama" 
//   className="w-full h-64 rounded-lg" 
// />


// ============================================================================
// 5. EXEMPLO COMPLETO: GALERIA DE IMAGENS
// ============================================================================

export default function TourGalleryPage() {
  const lang = getLangPrefix(); // implementado acima
  
  // Imagens da galeria para este passeio
  const galleryImages = [
    { 
      src: `/images/${lang}/passeios/gallery/01.jpg`, 
      alt: 'Foto 1 do passeio' 
    },
    { 
      src: `/images/${lang}/passeios/gallery/02.jpg`, 
      alt: 'Foto 2 do passeio' 
    },
    { 
      src: `/images/${lang}/passeios/gallery/03.jpg`, 
      alt: 'Foto 3 do passeio' 
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {galleryImages.map((img, index) => (
        <AppImage 
          key={index}
          src={img.src}
          alt={img.alt}
          className="w-full h-48 rounded-lg"
        />
      ))}
    </div>
  );
}


// ============================================================================
// 6. EXEMPLO DE IMPORTAÇÃO DINÂMICA (para otimização)
// ============================================================================

// Para Images que só são usadas em páginas específicas
// Use next/dynamic ou React.lazy

// const TourImage = lazy(() => import('./components/TourImage'));


// ============================================================================
// NOTAS IMPORTANTES
// ============================================================================

/*
1. OTIMIZAÇÃO DE IMAGENS:
   - Use formatos modernos: .webp (melhor compressão)
   - Tamanhos recomendados:
     * Hero: 1920x1080 (ou 1200x800 para mobile)
     * Cards: 400x300
     * Thumbnails: 200x200
   - Comprima imagens com: TinyPNG, Squoosh, ou ImageOptim

2. NOMES DE ARQUIVOS:
   - Use letras minúsculas
   - Use hífen para separar palavras: alfama-view.jpg (não alfama_view.jpg ou AlfamaView.jpg)
   - Mantenha nomes curtos e descritivos

3. ORGANIZAÇÃO:
   - Imagens compartilhadas: public/images/shared/
   - Imagens por idioma: public/images/{lang}/...
   - Siga a estrutura de pastas sugerida no IMAGEM-MAPEAMENTO.md

4. ACESSIBILIDADE:
   - SEMPRE inclua o atributo alt nas imagens
   - Para imagens decorativas: alt=""
   - Para imagens informativas: alt="Descrição clara"

5. PERFORMANCE:
   - Use loading="lazy" para imagens abaixo do fold
   - Considere usar o componente next/image se migrar para Next.js
   - Para imagens grandes, considere usar srcset
*/
