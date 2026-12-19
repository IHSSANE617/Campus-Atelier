
import { useState, useEffect } from "react";

// Composant Chrono
function Chrono() {
  const [temps, setTemps] = useState(0);

  useEffect(() => {
    console.log("Démarrage du chrono");

    const intervalle = setInterval(() => {
      setTemps((ancienTemps) => ancienTemps + 1);
    }, 1000);

    return () => {
      console.log("Nettoyage du chrono");
      clearInterval(intervalle);
    };
  }, []);

  return (
    <p className="chrono">
      Temps écoulé : {temps} seconde(s)
    </p>
  );
}

function FormulaireInscription({ atelier, onInscrire, onAnnuler }) {
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [confirmation, setConfirmation] = useState(false);
  const [erreurs, setErreurs] = useState({});

  // Récupérer l'identifiant de l'atelier
  const atelierId = atelier.id;

  // Modifier le titre de l'onglet
  useEffect(() => {
    const ancienTitre = document.title;

    document.title = `Inscription - ${atelier.titre}`;

    return () => {
      document.title = ancienTitre;
    };
  }, [atelierId]);

  function handleSubmit(e) {
    e.preventDefault();

    const nouvellesErreurs = {};

    if (nom.trim().length < 2) {
      nouvellesErreurs.nom =
        "Le nom doit contenir au moins 2 caractères.";
    }

    if (
      !email.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      nouvellesErreurs.email = "Veuillez saisir un email valide.";
    }

    if (!confirmation) {
      nouvellesErreurs.confirmation =
        "Veuillez confirmer votre inscription.";
    }

    setErreurs(nouvellesErreurs);

    if (Object.keys(nouvellesErreurs).length === 0) {
      onInscrire({
        nom: nom.trim(),
        email: email.trim()
      });
    }
  }

  return (
    <form onSubmit={handleSubmit} className="inscription">

      <h3>Inscription à : {atelier.titre}</h3>

      {/* Chronomètre */}
      <Chrono />

      <label>Nom complet</label>
      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
      />

      {erreurs.nom && (
        <p className="erreur">{erreurs.nom}</p>
      )}

      <label>Email</label>
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      {erreurs.email && (
        <p className="erreur">{erreurs.email}</p>
      )}

      <label>
        <input
          type="checkbox"
          checked={confirmation}
          onChange={(e) => setConfirmation(e.target.checked)}
        />
        Je confirme mon inscription
      </label>

      {erreurs.confirmation && (
        <p className="erreur">{erreurs.confirmation}</p>
      )}

      <button type="submit">
        Valider l'inscription
      </button>

      <button type="button" onClick={onAnnuler}>
        Annuler
      </button>

    </form>
  );
}

export default FormulaireInscription;
