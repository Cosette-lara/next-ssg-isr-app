// src/types/rick.ts
export interface RMOrigin {
    name: string;
    url: string;
}

export interface RMLocation {
    name: string;
    url: string;
}

export interface RMCharacter {
    id: number;
    name: string;
    status: string; // "Alive" | "Dead" | "unknown"
    species: string;
    type: string;
    gender: string; // "Male" | "Female" | "unknown"
    origin: RMOrigin;
    location: RMLocation;
    image: string; // url
    episode: string[]; // list of episode urls
    url: string;
    created: string;
}

export interface RMListInfo {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
}

export interface RMCharactersResponse {
    info: RMListInfo;
    results: RMCharacter[];
}
