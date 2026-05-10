// src/domain/entities/Movie.ts
export interface Movie {
    id: number;
    title: string;
    overview: string;
    posterPath: string | null;
    backdropPath: string | null;
    releaseDate: string;
    voteAverage: number;
    voteCount: number;
    genreIds: number[];
    popularity: number;
    adult: boolean;
  }
  
 
  
  
  
  
  
 
  
