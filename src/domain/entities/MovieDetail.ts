 // src/domain/entities/MovieDetail.ts
 import { Genre } from './Genre';
 import { Cast, Crew } from './Cast';
 
 export interface MovieDetail {
   id: number;
   title: string;
   tagline: string;
   overview: string;
   posterPath: string | null;
   backdropPath: string | null;
   releaseDate: string;
   runtime: number | null;
   voteAverage: number;
   voteCount: number;
   genres: Genre[];
   budget: number;
   revenue: number;
   status: string;
   homepage: string | null;
   cast: Cast[];
   crew: Crew[];
   director: string | null;
 }