"use client"
import { useState } from "react"

const conversations = [
  {
    id: 1,
    nom: "Koffi Mensah",
    role: "Dev Senior Fullstack",
    avatar: "KM",
    couleur: "#2563EB",
    dernier: "Est-ce que tu as pu intégrer le module de chiffrement ?",
    heure: "14:05",
    nonLu: 2,
  },
  {
    id: 2,
    nom: "Amina Diop",
    role: "Investisseur",
    avatar: "AD",
    couleur: "#0F8A7A",
    dernier: "Pouvez-vous me donner plus de détails ?",
    heure: "13:45",
    nonLu: 0,
  },
  {
    id: 3,
    nom: "Tech Solutions Ltd",
    role: "Entreprise",
    avatar: "TS",
    couleur: "#534AB7",
    dernier: "Offre acceptée, on se retrouve demain.",
    heure: "11:20",
    nonLu: 0,
  },
  {
    id: 4,
    nom: "Jean-Luc Mbarga",
    role: "Investisseur",
    avatar: "JL",
    couleur: "#D85A30",
    dernier: "On se rapproche d'un accord.",
    heure: "09:15",
    nonLu: 0,
  },
]

const messagesInitiaux = [
  { id: 1, expediteur: "Koffi Mensah", texte: "Bonjour, j'ai bien reçu votre proposition de partenariat.", heure: "14:00", moi: false },
  { id: 2, expediteur: "moi", texte: "Parfait ! Est-ce que tu as pu intégrer le module de chiffrement ?", heure: "14:02", moi: true },
  { id: 3, expediteur: "Koffi Mensah", texte: "Oui, j'ai terminé l'intégration avec PostgreSQL.", heure: "14:05", moi: false },
  { id: 4, expediteur: "moi", texte: "Excellent ! On peut maintenant préparer le contrat de prestation.", heure: "14:08", moi: true },
]

export default function Messagerie() {
  const [convActive, setConvActive] = useState(1)
  const [nouveauMessage, setNouveauMessage] = useState("")
  const [contratOuvert, setContratOuvert] = useState(false)
  const [contratSigne, setContratSigne] = useState(false)
  const [messagesList, setMessagesList] = useState(messagesInitiaux)
  const [recherche, setRecherche] = useState("")
  const [notification, setNotification] = useState("")

  function informer(message: string) {
    setNotification(message)
    window.setTimeout(() => setNotification(""), 3200)
  }

  function envoyerMessage() {
    if (nouveauMessage.trim() === "") return
    setMessagesList([
      ...messagesList,
      {
        id: messagesList.length + 1,
        expediteur: "moi",
        texte: nouveauMessage,
        heure: new Date().toLocaleTimeString("fr-FR", {hour:"2-digit", minute:"2-digit"}),
        moi: true,
      }
    ])
    setNouveauMessage("")
  }

  function handleSignerContrat() {
    setContratSigne(true)
    setTimeout(() => {
      setContratOuvert(false)
      setContratSigne(false)
      setMessagesList([
        ...messagesList,
        {
          id: messagesList.length + 1,
          expediteur: "moi",
          texte: "✅ Contrat signé électroniquement. OkeTech a enregistré votre accord.",
          heure: new Date().toLocaleTimeString("fr-FR", {hour:"2-digit", minute:"2-digit"}),
          moi: true,
        }
      ])
    }, 2000)
  }

  const convSelectionnee = conversations.find((c) => c.id === convActive)

  const convsFiltrees = conversations.filter((c) =>
    c.nom.toLowerCase().includes(recherche.toLowerCase())
  )

  return (
    <div className="messagerie">

      {/* SIDEBAR CONVERSATIONS */}
      <aside className="messagerie-sidebar">
        <div className="messagerie-sidebar-entete">
          <h2 className="messagerie-titre">Messages</h2>
          <button
            className="btn-nouvelle-conv"
            title="Nouvelle conversation"
            aria-label="Créer une nouvelle conversation"
            onClick={() => informer("La création d'une conversation sera activée avec le service de messagerie.")}
          >
            +
          </button>
        </div>
        <input
          type="text"
          placeholder="Rechercher..."
          title="Rechercher une conversation"
          className="messagerie-recherche"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <div className="conversations-liste">
          {convsFiltrees.map((conv) => (
            <div
              key={conv.id}
              className={convActive === conv.id ? "conversation-item actif" : "conversation-item"}
              role="button"
              tabIndex={0}
              aria-pressed={convActive === conv.id}
              onClick={() => setConvActive(conv.id)}
              onKeyDown={(event) => (event.key === "Enter" || event.key === " ") && setConvActive(conv.id)}
            >
              <div className="conv-avatar" style={{background: conv.couleur}}>
                {conv.avatar}
              </div>
              <div className="conv-info">
                <div className="conv-header">
                  <p className="conv-nom">{conv.nom}</p>
                  <p className="conv-heure">{conv.heure}</p>
                </div>
                <div className="conv-header">
                  <p className="conv-dernier">{conv.dernier}</p>
                  {conv.nonLu > 0 && (
                    <span className="conv-nonlu">{conv.nonLu}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
          {convsFiltrees.length === 0 && (
            <p style={{padding:"20px", textAlign:"center", color:"#94A3B8", fontSize:"13px"}}>
              Aucune conversation trouvée.
            </p>
          )}
        </div>
      </aside>

      {/* ZONE DE CHAT */}
      <div className="messagerie-chat">
        {notification && <div className="messagerie-notification" role="status">ℹ️ {notification}</div>}

        {/* En-tête chat */}
        <div className="chat-entete">
          <div className="chat-entete-gauche">
            <div className="conv-avatar" style={{background: convSelectionnee?.couleur}}>
              {convSelectionnee?.avatar}
            </div>
            <div>
              <p className="chat-nom">{convSelectionnee?.nom}</p>
              <p className="chat-role">{convSelectionnee?.role}</p>
            </div>
          </div>
          <div className="chat-entete-actions">
            <button
              className="btn-chat-action"
              title="Appel vidéo"
              aria-label="Démarrer un appel vidéo"
              onClick={() => informer("L'appel vidéo sera disponible après connexion au service temps réel.")}
            >
              📹
            </button>
            <button
              className="btn-chat-action"
              title="Rechercher dans la conversation"
              aria-label="Rechercher dans la conversation"
              onClick={() => informer("Utilisez la recherche de conversations à gauche dans cette version.")}
            >
              🔍
            </button>
            <button
              className="btn-chat-action"
              title="Plus d'options"
              aria-label="Afficher les options supplémentaires"
              onClick={() => informer("Aucune option supplémentaire n'est nécessaire dans cette démonstration.")}
            >
              ⋮
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="chat-messages">
          {messagesList.map((msg) => (
            <div
              key={msg.id}
              className={msg.moi ? "message message-moi" : "message message-autre"}
            >
              <p className="message-texte">{msg.texte}</p>
              <p className="message-heure">{msg.heure}</p>
            </div>
          ))}

          {/* Carte contrat */}
          <div className="contrat-carte">
            <p className="contrat-carte-titre">📄 Contrat de Partenariat Tech</p>
            <p className="contrat-carte-version">v2.4 — {contratSigne ? "Signé ✅" : "En attente de signature"}</p>
            <div className="contrat-carte-actions">
              <button
                className="btn-consulter"
                onClick={() => setContratOuvert(true)}
              >
                Consulter
              </button>
              {!contratSigne && (
                <button
                  className="btn-signer"
                  onClick={() => setContratOuvert(true)}
                >
                  Signer
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Zone de saisie */}
        <div className="chat-saisie">
          <div className="chat-saisie-actions">
            <button
              className="btn-chat-action"
              onClick={() => setContratOuvert(true)}
            >
              📄 Générer Contrat
            </button>
          </div>
          <div className="chat-input-zone">
            <input
              type="text"
              placeholder="Écrivez votre message ici..."
              title="Écrire un message"
              className="chat-input"
              value={nouveauMessage}
              onChange={(e) => setNouveauMessage(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && envoyerMessage()}
            />
            <button type="button" className="btn-envoyer" aria-label="Envoyer le message" onClick={envoyerMessage}>
              ➤
            </button>
          </div>
        </div>

      </div>

      {/* MODAL CONTRAT */}
      {contratOuvert && (
        <div className="modal-overlay" onClick={() => setContratOuvert(false)}>
          <div className="modal contrat-modal" role="dialog" aria-modal="true" aria-labelledby="titre-contrat" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="modal-fermer" aria-label="Fermer" onClick={() => setContratOuvert(false)}>✕</button>
            <h3 id="titre-contrat" className="modal-titre">Aperçu du Contrat Juridique</h3>
            <p className="modal-desc">Veuillez réviser les termes avant de procéder à la signature numérique.</p>
            <div className="contrat-contenu">
              <p className="contrat-sous-titre">CONTRAT DE PRESTATION DE SERVICES TECHNOLOGIQUES</p>
              <p className="contrat-article">ENTRE LES SOUSSIGNÉS :</p>
              <p className="contrat-texte"><strong>L&apos;INVESTISSEUR :</strong> Amina Diop, demeurant à Dakar, Sénégal.</p>
              <p className="contrat-texte"><strong>LE DÉVELOPPEUR :</strong> Koffi Mensah, demeurant à Lomé, Togo.</p>
              <p className="contrat-article">ARTICLE 1 : OBJET DU CONTRAT</p>
              <p className="contrat-texte">
                Le présent contrat a pour objet de définir les conditions dans lesquelles le Développeur
                s&apos;engage à réaliser pour l&apos;Investisseur le développement d&apos;une plateforme d&apos;e-Gouvernance sécurisée.
              </p>
              <p className="contrat-article">ARTICLE 2 : PROPRIÉTÉ INTELLECTUELLE</p>
              <p className="contrat-texte">
                L&apos;ensemble des codes sources et documentations techniques développés dans le cadre
                de cette mission sera la propriété exclusive de l&apos;Investisseur dès complet paiement des honoraires.
              </p>
              <div className="contrat-note">
                ℹ️ Ce contrat est généré automatiquement par OkeTech et possède une valeur juridique
                contraignante une fois signé électroniquement.
              </div>
            </div>

            {contratSigne ? (
              <div className="succes-message">
                ✅ Contrat signé avec succès ! Redirection en cours...
              </div>
            ) : (
              <div className="modal-actions">
                <button
                  className="btn-rapport"
                  onClick={() => setContratOuvert(false)}
                >
                  Fermer
                </button>
                <button
                  className="btn-nouveau-projet"
                  onClick={handleSignerContrat}
                >
                  🔒 Signer Numériquement
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  )
}
