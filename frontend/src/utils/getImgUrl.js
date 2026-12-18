const imageModules = import.meta.glob('../assets/books/*.{png,jpg,jpeg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
});

const getImgUrl = (imagePath) => {
  if (!imagePath) return '';
  if (/^https?:\/\//.test(imagePath) || imagePath.startsWith('/')) return imagePath;

  const fileName = imagePath.split('/').pop();
  const match = Object.entries(imageModules).find(([path]) => path.endsWith(`/${fileName}`));
  return match?.[1] || '';
};

export default getImgUrl;