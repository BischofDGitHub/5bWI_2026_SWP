import { PokemonDAO } from './PokemonDAO';
import { Pokemon } from '../model/Pokemon';
import { v4 as uuidv4 } from 'uuid';

export class RealPokemonDAO implements PokemonDAO {
    // In a real scenario, this would be a database client
    private pokedex: Pokemon[] = [
        { id: uuidv4(), name: "Pikachu", type: "Electric", level: 10 },
        { id: uuidv4(), name: "Raichu", type: "Electric", level: 30 }
    ];

    private simulateDelay(): Promise<void> {
        return new Promise(resolve => setTimeout(resolve, 500)); // 500ms delay
    }

    async getAll(): Promise<Pokemon[]> {
        await this.simulateDelay();
        console.log("RealPokemonDAO: Fetching all pokemon from DB...");
        return this.pokedex;
    }

    async getById(id: string): Promise<Pokemon | undefined> {
        await this.simulateDelay();
        console.log(`RealPokemonDAO: Fetching pokemon ${id} from DB...`);
        return this.pokedex.find(p => p.id === id);
    }

    async create(pokemon: Pokemon): Promise<Pokemon> {
        await this.simulateDelay();
        console.log(`RealPokemonDAO: Creating pokemon ${pokemon.name} in DB...`);
        this.pokedex.push(pokemon);
        return pokemon;
    }

    async update(id: string, pokemon: Partial<Pokemon>): Promise<Pokemon | undefined> {
        await this.simulateDelay();
        console.log(`RealPokemonDAO: Updating pokemon ${id} in DB...`);
        const index = this.pokedex.findIndex(p => p.id === id);
        if (index !== -1) {
            this.pokedex[index] = { ...this.pokedex[index], ...pokemon };
            return this.pokedex[index];
        }
        return undefined;
    }

    async delete(id: string): Promise<boolean> {
        await this.simulateDelay();
        console.log(`RealPokemonDAO: Deleting pokemon ${id} from DB...`);
        const initialLength = this.pokedex.length;
        this.pokedex = this.pokedex.filter(p => p.id !== id);
        return this.pokedex.length < initialLength;
    }
}
