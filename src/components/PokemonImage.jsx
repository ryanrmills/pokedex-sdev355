export default function PokemonImage({name, image}){
  if (!name || !image) return;
  return (
    <img className="pokemon-image" src={image} alt={name} />
  )
}
