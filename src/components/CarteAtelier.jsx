
function CarteAtelier({
  id,
  titre,
  niveau,
  places,
  onChoisir,
  selectionne
}) {
  return (
    <article className={selectionne ? "selected" : ""}>
      <h2>{titre}</h2>

      <p>Référence : {id}</p>

      <p>Niveau : {niveau}</p>

      <p>
        {places === 0 ? "Complet" : `${places} places libres`}
      </p>

      {places === 1 && <p className="derniere-place">Dernière place !</p>}

      <button
        disabled={places === 0}
        onClick={() => onChoisir(id)}
      >
        S'inscrire
      </button>
    </article>
  );
}

export default CarteAtelier;
