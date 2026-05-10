import { MovieDetail } from '../entities/MovieDetail';
import { IMovieRepository } from '../repositories/IMovieRepository';

export class GetMovieDetail {
  constructor(private repository: IMovieRepository) {}

  async execute(id: number): Promise<MovieDetail> {
    if (!id) throw new Error('Movie ID diperlukan');
    return this.repository.getMovieDetail(id);
  }
}