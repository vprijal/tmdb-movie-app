  // src/domain/entities/PaginatedResult.ts
  import { Movie } from './Movie';
  
  export interface PaginatedResult {
    results: Movie[];
    page: number;
    totalPages: number;
    totalResults: number;
  }