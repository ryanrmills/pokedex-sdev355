export default function PokemonStats({ stats }){
  if (!stats) return;
  return (
    <ul className="pokemon-stats">
      {
        stats.map(stat => (
          <li key={stat.stat.name}>
            {stat.stat.name}: {stat.base_stat}
          </li>
        ))
      }
    </ul>
  )
}
