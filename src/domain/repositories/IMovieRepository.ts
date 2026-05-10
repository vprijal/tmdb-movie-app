import { PaginatedResult } from '../entities/PaginatedResult';
import { MovieDetail } from '../entities/MovieDetail';

export interface IMovieRepository {
  getPopular(page?: number): Promise<PaginatedResult>;
  getNowPlaying(page?: number): Promise<PaginatedResult>;
  getTopRated(page?: number): Promise<PaginatedResult>;
  getUpcoming(page?: number): Promise<PaginatedResult>;
  getMovieDetail(id: number): Promise<MovieDetail>;
  searchMovies(query: string, page?: number): Promise<PaginatedResult>;
}