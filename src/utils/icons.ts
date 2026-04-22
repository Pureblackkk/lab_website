/**
 * Icon asset loading utilities
 */

// Dynamically import all icons from a folder
const iconModules = import.meta.glob('@/assets/main-project-icons/*.svg', {
  eager: true,
}) as Record<string, { default: string }>;

/**
 * Get icon URL by filename
 * @param iconName filename like "project-alpha.svg"
 * @returns URL to the icon asset
 */
export const getIconUrl = (iconName: string): string => {
  const iconPath = `/src/assets/main-project-icons/${iconName}`;
  const module = iconModules[iconPath];
  if (!module) {
    console.warn(`Icon not found: ${iconName}`);
    return '';
  }
  return module.default;
};