import {PaginatedResult} from '../entities/PaginatedResult'
import {IMovieRepository} from '../repositories/IMovieRepository'

export class GetPopularMovies {
    constructor(private repository: IMovieRepository) {}

    async execute(page: number = 1): Promise<PaginatedResult> {
        return this.repository.getPopular(page)
    }
}