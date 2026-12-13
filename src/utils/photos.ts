const photoModules = import.meta.glob<string>(
  '../assets/photos/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const galleryModules = import.meta.glob<string>(
  '../assets/gallery/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true, import: 'default' }
);

const photoMap: Record<string, string> = {};

for (const [path, url] of Object.entries(photoModules)) {
  const filename = path.split('/').pop() ?? '';
  const stem = filename.replace(/\.[^/.]+$/, '').toLowerCase();
  if (stem) {
    photoMap[stem] = url;
  }
}

export function getPhoto(key: string): string | undefined {
  return photoMap[key.toLowerCase()];
}

export interface GalleryItem {
  id: string;
  filename: string;
  src: string;
  alt: string;
}

export function getGalleryPhotos(): GalleryItem[] {
  return Object.entries(galleryModules)
    .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
    .map(([path, url], index) => {
      const filename = path.split('/').pop() ?? `gallery-${index + 1}`;
      const cleanName = filename
        .replace(/\.[^/.]+$/, '')
        .replace(/[-_]+/g, ' ')
        .trim();
      return {
        id: `${filename}-${index}`,
        filename,
        src: url,
        alt: cleanName
          ? `Gallery photo: ${cleanName}`
          : `Portfolio gallery photo ${index + 1}`,
      };
    });
}
