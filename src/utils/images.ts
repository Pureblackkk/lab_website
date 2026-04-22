/**
 * Image asset loading utilities
 */

// Dynamically import all images from assets folder (svg, png, jpg, etc.)
const imageModules = import.meta.glob('@/assets/**/*.{svg,png,jpg,jpeg,gif,webp}', {
  eager: true,
}) as Record<string, { default: string }>;

/**
 * Get image URL by path
 * @param imagePath full path like "/src/assets/team/member1.svg"
 * @returns URL to the image asset
 */
export const getImageUrl = (imagePath: string): string => {
  const module = imageModules[imagePath];
  if (!module) {
    console.warn(`Image not found: ${imagePath}`);
    return '';
  }
  return module.default;
};