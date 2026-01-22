import { Pokemon } from '../model/Pokemon';

export interface PokemonDAO {
    getAll(): Promise<Pokemon[]>;
    getById(id: string): Promise<Pokemon | undefined>;
    create(pokemon: Pokemon): Promise<Pokemon>;
    update(id: string, pokemon: Partial<Pokemon>): Promise<Pokemon | undefined>;
    delete(id: string): Promise<boolean>;
}
