import { PokemonDAO } from './PokemonDAO';
import { Pokemon } from '../model/Pokemon';
import { v4 as uuidv4 } from 'uuid';

export class FakePokemonDAO implements PokemonDAO {
    private pokedex: Pokemon[] = [
        { id: uuidv4(), name: "Bulbasaur", type: "Grass/Poison", level: 5 },
        { id: uuidv4(), name: "Charmander", type: "Fire", level: 5 },
        { id: uuidv4(), name: "Squirtle", type: "Water", level: 5 }
    ];

    async getAll(): Promise<Pokemon[]> {
        return this.pokedex;
    }

    async getById(id: string): Promise<Pokemon | undefined> {
        return this.pokedex.find(p => p.id === id);
    }

    async create(pokemon: Pokemon): Promise<Pokemon> {
        this.pokedex.push(pokemon);
        return pokemon;
    }

    async update(id: string, pokemon: Partial<Pokemon>): Promise<Pokemon | undefined> {
        const index = this.pokedex.findIndex(p => p.id === id);
        if (index !== -1) {
            this.pokedex[index] = { ...this.pokedex[index], ...pokemon };
            return this.pokedex[index];
        }
        return undefined;
    }

    async delete(id: string): Promise<boolean> {
        const initialLength = this.pokedex.length;
        this.pokedex = this.pokedex.filter(p => p.id !== id);
        return this.pokedex.length < initialLength;
    }
}
