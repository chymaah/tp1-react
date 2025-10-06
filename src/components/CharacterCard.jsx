function CharacterCard({ character }) {
  return (
    <div className="character-card">
      <img src={character.image} alt={character.name} />
      <h2>{character.name}</h2>
      <p>{character.status} - {character.species}</p>
    </div>
  );
}

export default CharacterCard;
