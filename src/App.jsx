
import { useState } from "react";
import Entete from "./components/Entete";
import CarteAtelier from "./components/CarteAtelier";
import PiedPage from "./components/PiedPage";
import FormulaireInscription from "./components/FormulaireInscription";
import { ateliers } from "./data/Ateliers";
import "./App.css";

function App() {
  const [recherche, setRecherche] = useState("");
  const [disponiblesSeulement, setDisponiblesSeulement] = useState(false);
  const [idSelectionne, setIdSelectionne] = useState(null);
  const [inscriptions, setInscriptions] = useState([]);

  function placesLibres(atelier) {
    const nombreInscrits = inscriptions.filter(
      (inscription) => inscription.atelierId === atelier.id
    ).length;

    return atelier.places - nombreInscrits;
  }

  const ateliersFiltres = ateliers.filter((atelier) => {
    const correspondRecherche = atelier.titre
      .toLowerCase()
      .includes(recherche.trim().toLowerCase());

    const estDisponible = placesLibres(atelier) > 0;

    return correspondRecherche &&
      (!disponiblesSeulement || estDisponible);
  });

  const atelierSelectionne = ateliers.find(
    (atelier) => atelier.id === idSelectionne
  );

  function inscrire({ nom, email }) {
    const atelier = ateliers.find(
      (a) => a.id === idSelectionne
    );

    if (!atelier) return;

    if (placesLibres(atelier) <= 0) {
      alert("Cet atelier est complet.");
      return;
    }

    const existeDeja = inscriptions.some(
      (inscription) =>
        inscription.atelierId === atelier.id &&
        inscription.email.toLowerCase() === email.toLowerCase()
    );

    if (existeDeja) {
      alert("Cet email est déjà inscrit à cet atelier.");
      return;
    }

    const nouvelleInscription = {
      id: crypto.randomUUID(),
      atelierId: atelier.id,
      nom,
      email
    };

    setInscriptions([...inscriptions, nouvelleInscription]);
    setIdSelectionne(null);

    alert("Inscription réussie !");
  }

  return (
    <>
      <Entete />

      <main>
        <h2>Nos ateliers</h2>

        <div className="filtres">
          <input
            type="text"
            placeholder="Rechercher un atelier..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={disponiblesSeulement}
              onChange={(e) =>
                setDisponiblesSeulement(e.target.checked)
              }
            />
            Places disponibles uniquement
          </label>
        </div>

        <p>Nombre de résultats : {ateliersFiltres.length}</p>

        <div className="grille">
          {ateliersFiltres.length === 0 ? (
            <p>Aucun atelier trouvé</p>
          ) : (
            ateliersFiltres.map((atelier) => (
              <CarteAtelier
                key={atelier.id}
                id={atelier.id}
                titre={atelier.titre}
                niveau={atelier.niveau}
                places={placesLibres(atelier)}
                onChoisir={setIdSelectionne}
                selectionne={idSelectionne === atelier.id}
              />
            ))
          )}
        </div>

        {atelierSelectionne && (
          <FormulaireInscription
            key={idSelectionne}
            atelier={atelierSelectionne}
            onInscrire={inscrire}
            onAnnuler={() => setIdSelectionne(null)}
          />
        )}

        <section>
          <h2>Liste des inscriptions</h2>

          {inscriptions.length === 0 ? (
            <p>Aucune inscription pour le moment.</p>
          ) : (
            inscriptions.map((inscription) => (
              <p key={inscription.id}>
                {inscription.nom} — {inscription.email}
              </p>
            ))
          )}
        </section>
      </main>

      <PiedPage />
    </>
  );
}

export default App;
