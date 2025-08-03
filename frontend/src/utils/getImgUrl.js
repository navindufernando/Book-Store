import getBaseUrl from './baseURL';

const getImgUrl = (imagePath) => {
  if (!imagePath) return '/default-book-cover.jpg';
  return `/assets/books/${imagePath}`; // Use local assets path
};

export default getImgUrl;