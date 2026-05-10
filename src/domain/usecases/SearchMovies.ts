import { PaginatedResult } from '../entities/PaginatedResult';
import { IMovieRepository } from '../repositories/IMovieRepository';

export class SearchMovies {
  constructor(private repository: IMovieRepository) {}

  async execute(query: string, page: number = 1): Promise<PaginatedResult> {
    const trimmed = query.trim();
    if (!trimmed || trimmed.length < 2) {
      return { results: [], page: 1, totalPages: 0, totalResults: 0 };
    }
    return this.repository.searchMovies(trimmed, page);
  }
}