// src/domain/entities/Cast.ts
export interface Cast {
    id: number;
    name: string;
    character: string;
    profilePath: string | null;
    order: number;
}

export interface Crew {
    id: number;
    name: string;
    job: string;
    department: string;
    profilePath: string | null;
}