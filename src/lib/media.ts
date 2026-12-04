/**
 * Retrouve une image de src/assets/medias à partir de son chemin court,
 * par exemple media('break-the-code/defi_grande_salle.png').
 * Utilisé par les galeries des pages .mdx : pas besoin d'importer chaque image.
 */
import type { ImageMetadata } from 'astro';

const images = import.meta.glob<{ default: ImageMetadata }>('/src/assets/medias/**/*.{png,jpg,jpeg,webp}', {
  eager: true,
});

export function media(path: string): ImageMetadata {
  const found = images[`/src/assets/medias/${path}`];
  if (!found) throw new Error(`Image introuvable dans src/assets/medias : ${path}`);
  return found.default;
}

/**
 * Prépare une image pour la visionneuse : la grande version fait au plus
 * 2000 px de large et 1800 px de haut.
 */
export async function lightboxVersion(img: ImageMetadata): Promise<string> {
  const { getImage } = await import('astro:assets');
  const width = Math.min(img.width, 2000, Math.floor((1800 * img.width) / img.height));
  const full = await getImage({ src: img, width, format: 'webp' });
  return full.src;
}
