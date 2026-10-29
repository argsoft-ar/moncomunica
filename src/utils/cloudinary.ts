/**
 * Utilidad para generar URLs optimizadas de Cloudinary.
 * Asegura que todas las imágenes sirvan en formato WebP/AVIF (f_auto),
 * compresión de calidad automática (q_auto) y un ancho razonable (w_1000)
 * para evitar descargas pesadas de fotografías en alta resolución.
 */

export const CLOUDINARY_CLOUD_NAME = 'dirc7jd9e';

export const getCloudinaryUrl = (imageUrl: string, width = 1000): string => {
  if (!imageUrl) return '';

  const transformParams = `f_auto,q_auto,w_${width},c_limit`;

  // Si ya es una URL de Cloudinary con transformaciones anteriores, actualizamos
  if (imageUrl.includes('res.cloudinary.com')) {
    if (imageUrl.includes('/upload/f_auto,q_auto/')) {
      return imageUrl.replace('/upload/f_auto,q_auto/', `/upload/${transformParams}/`);
    }
    if (imageUrl.includes('/upload/')) {
      return imageUrl.replace('/upload/', `/upload/${transformParams}/`);
    }
    return imageUrl;
  }

  // Si es otra URL externa (placeholders, etc.), devolverla intacta
  if (imageUrl.startsWith('http')) return imageUrl;

  // Genera la URL optimizada para IDs proporcionados
  return `https://res.cloudinary.com/${CLOUDINARY_CLOUD_NAME}/image/upload/${transformParams}/${imageUrl}`;
};
