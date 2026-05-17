import {useState, useEffect} from 'react';
import PokemonImage from './PokemonImage';
import PokemonStats from './PokemonStats';

export default function PokemonCard(){
    const [name, setName] = useState('');
    const [pokemonApi, setPokemonApi] = useState('');
    const [image, setImage] = useState(null);
    const [stats, setStats] = useState(null);
    const [pokemonOptions, setPokemonOptions] = useState([]);


    async function loadPokemonOptions(){
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const data = await res.json();
        const justPokemons = data.results;
        setPokemonOptions(justPokemons);
    }
    
    async function loadPokemonDetails(){
        if (pokemonApi.length < 1) return;
        const res = await fetch(pokemonApi.url);
        const data = await res.json();
        setStats(data.stats);
        setImage(data.sprites.front_default);
    }

    useEffect(() => {
        loadPokemonOptions()
    }, [])

    useEffect(() => {
        loadPokemonDetails();
    }, [name])

    return (
        <div className="pokemon-card">
            <div className="pokemon-picker">
                <h2>Select a pokemon</h2>
                <select 
                    className="pokemon-select"
                    value={name} 
                    onChange={(e) => {
                        setName(e.target.value);
                        setPokemonApi(pokemonOptions.find(item => item.name == e.target.value));
                    }}
                >
                    <option value="">Pick a pokemon</option>
                    {
                        pokemonOptions.map((pokemon) => (
                            <option value={pokemon.name} key={pokemon.name}>{pokemon.name}</option>
                        ))
                    }
                </select>
            </div>
            <div className="pokemon-details">
                <h2>{name}</h2>
                <PokemonImage name={name} image={image} />
                <PokemonStats stats={stats} />
            </div>
        </div>
    )
}
