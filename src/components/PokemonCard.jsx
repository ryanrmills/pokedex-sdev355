import {useState, useEffect} from 'react';

export default function PokemonCard(){
    const [name, setName] = useState('');
    const [image, setImage] = useState(null);
    const [stats, setStats] = useState(null);
    const [pokemon, setPokemon] = useState('');


    async function loadPokemon(){
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=10");
        const data = await res.json();
        console.log({thedata: data});
    }

    useEffect(() => {
        loadPokemon();
    })

    return (
        <div>
            <div>
                <h2>Select a pokemon</h2>
                
            </div>
            <div>
                <h1>{name}</h1>
                {/* <img src={image} /> */}
            </div>
        </div>
    )
}