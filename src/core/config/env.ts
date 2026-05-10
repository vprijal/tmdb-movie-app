import { TMDB_API_KEY, TMDB_BASE_URL, TMDB_IMAGE_URL } from '@env';

export const ENV = {
    TMDB_API_KEY: TMDB_API_KEY as string,
    TMDB_BASE_URL: TMDB_BASE_URL as string,
    TMDB_IMAGE_URL: TMDB_IMAGE_URL as string,
};

export const getImageUrl = (path: string | null, size: 'w200' | 'w500' | 'original' = 'w500') => {
    if (!path) return null;
    return `${ENV.TMDB_IMAGE_URL}/${size}/${path}`;
};