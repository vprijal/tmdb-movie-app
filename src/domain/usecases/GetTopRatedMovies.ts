import { PaginatedResult } from '../entities/PaginatedResult';
import { IMovieRepository } from '../repositories/IMovieRepository';

export class GetTopRatedMovies {
  constructor(private repository: IMovieRepository) {}

  async execute(page: number = 1): Promise<PaginatedResult> {
    return this.repository.getTopRated(page);
  }
}