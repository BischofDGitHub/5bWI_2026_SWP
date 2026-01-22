import { Pokemon } from '../model/Pokemon';

export function toXML(data: Pokemon | Pokemon[] | any): string {
    if (Array.isArray(data)) {
        return `<Pokedex>\n${data.map(p => pokemonToXML(p)).join('\n')}\n</Pokedex>`;
    } else if (isPokemon(data)) {
        return pokemonToXML(data);
    } else {
        // Fallback for simple objects/messages
        return `<Response>${JSON.stringify(data)}</Response>`;
    }
}

function pokemonToXML(p: Pokemon): string {
    return `  <Pokemon>
    <Id>${p.id}</Id>
    <Name>${p.name}</Name>
    <Type>${p.type}</Type>
    <Level>${p.level}</Level>
  </Pokemon>`;
}

function isPokemon(obj: any): obj is Pokemon {
    return obj && typeof obj.id === 'string' && typeof obj.name === 'string';
}
