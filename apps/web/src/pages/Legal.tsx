import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"

const h2 = "text-lg font-semibold scroll-mt-6"
const h3 = "text-sm font-medium mt-4"
const p = "text-sm text-muted"

export function Legal() {
  const { hash } = useLocation()

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash])

  return (
    <div className="min-h-full p-6 bg-[radial-gradient(ellipse_at_top,rgba(37,99,235,0.18),transparent_55%),radial-gradient(ellipse_at_bottom,rgba(2,132,199,0.12),transparent_55%)]">
      <main className="max-w-3xl mx-auto rounded-2xl border border-border bg-surface/80 backdrop-blur p-8 shadow-sm space-y-8">
        <div>
          <Link to="/" className="text-sm text-muted hover:underline">← Retour à l'accueil</Link>
          <h1 className="mt-3 text-2xl font-semibold">Informations légales</h1>
          <nav aria-label="Sommaire" className="mt-3">
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
              <li><a href="#mentions" className="text-primary hover:underline">Mentions légales</a></li>
              <li><a href="#cgu" className="text-primary hover:underline">CGU</a></li>
              <li><a href="#confidentialite" className="text-primary hover:underline">Confidentialité</a></li>
              <li><a href="#cookies" className="text-primary hover:underline">Cookies</a></li>
            </ul>
          </nav>
        </div>

        <section id="mentions" className="space-y-3" aria-labelledby="mentions-title">
          <h2 id="mentions-title" className={h2}>Mentions légales</h2>
          <p className={p}>
            MonSuiviAuto est une application développée dans le cadre d'une formation
            (titre RNCP niveau 6). Elle est mise à disposition gratuitement et n'a pas de but commercial.
          </p>
          <p className={p}>
            <strong>Éditeur et directeur de la publication :</strong> Maxime Lecourt Guérin<br />
            <strong>Contact :</strong> <a href="mailto:monsuiviauto.contact@gmail.com" className="underline">monsuiviauto.contact@gmail.com</a>
          </p>
          <h3 className={h3}>Hébergement</h3>
          <ul className={`${p} list-disc pl-5 space-y-1`}>
            <li>Site web : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis</li>
            <li>Serveur de l'application : Render Services, Inc. (États-Unis), serveur situé à Francfort (Allemagne)</li>
            <li>Base de données principale : TiDB Cloud (PingCAP), serveurs situés à Francfort (Allemagne)</li>
            <li>Journal d'activité : MongoDB Atlas (MongoDB, Inc.)</li>
            <li>Documents envoyés : Cloudinary Ltd.</li>
          </ul>
        </section>

        <section id="cgu" className="space-y-3" aria-labelledby="cgu-title">
          <h2 id="cgu-title" className={h2}>Conditions générales d'utilisation</h2>

          <h3 className={h3}>1. Objet</h3>
          <p className={p}>
            Les présentes conditions encadrent l'utilisation de MonSuiviAuto, une application qui permet
            de suivre l'entretien de ses véhicules : historique des entretiens, rappels, documents,
            suivi des coûts et recherche de garages.
          </p>

          <h3 className={h3}>2. Accès au service</h3>
          <p className={p}>
            Le service est gratuit. Il faut créer un compte avec une adresse email et un mot de passe.
            En créant un compte, l'utilisateur accepte les présentes conditions.
          </p>

          <h3 className={h3}>3. Compte utilisateur</h3>
          <p className={p}>
            L'utilisateur est responsable de la confidentialité de son mot de passe et des informations
            qu'il saisit. Il peut supprimer son compte à tout moment depuis l'application.
          </p>

          <h3 className={h3}>4. Responsabilité</h3>
          <p className={p}>
            Les rappels sont calculés à partir des informations saisies par l'utilisateur et de règles
            générales (par exemple : vidange tous les ans ou tous les 10 000 km). Ils sont donnés à titre
            indicatif et ne remplacent pas les préconisations du constructeur ni l'avis d'un professionnel.
            L'éditeur ne peut pas garantir que le service soit disponible en permanence.
          </p>

          <h3 className={h3}>5. Propriété intellectuelle</h3>
          <p className={p}>
            Le code, le nom et l'interface de MonSuiviAuto appartiennent à l'éditeur. Les données saisies
            par l'utilisateur restent sa propriété. Les cartes affichées proviennent d'OpenStreetMap
            (© les contributeurs d'OpenStreetMap).
          </p>

          <h3 className={h3}>6. Droit applicable</h3>
          <p className={p}>Les présentes conditions sont soumises au droit français.</p>
        </section>

        <section id="confidentialite" className="space-y-3" aria-labelledby="confidentialite-title">
          <h2 id="confidentialite-title" className={h2}>Politique de confidentialité</h2>

          <h3 className={h3}>Données collectées</h3>
          <p className={p}>
            MonSuiviAuto collecte uniquement les données nécessaires au fonctionnement du service :
            adresse email, mot de passe (haché, jamais stocké en clair), type de compte, et les
            données que vous saisissez vous-même (véhicules, entretiens, rappels, documents).
            Sur la page des garages, votre position est utilisée uniquement pour la recherche et n'est pas enregistrée.
          </p>

          <h3 className={h3}>Utilisation des données</h3>
          <p className={p}>
            Vos données servent uniquement à faire fonctionner l'application et à vous envoyer les rappels
            d'entretien par email. Elles ne sont ni vendues, ni partagées, ni utilisées à des fins publicitaires.
          </p>

          <h3 className={h3}>Conservation des données</h3>
          <p className={p}>
            Vos données sont conservées tant que votre compte est actif et supprimées avec lui. Un journal
            des actions (création, modification, suppression) est conservé séparément pour la sécurité du service.
          </p>

          <h3 className={h3}>Vos droits</h3>
          <p className={p}>
            Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, de portabilité
            et d'effacement de vos données. Depuis l'application, vous pouvez :
          </p>
          <ul className={`${p} list-disc pl-5 space-y-1`}>
            <li>exporter l'ensemble de vos données avec le bouton « Exporter mes données » ;</li>
            <li>supprimer définitivement votre compte et toutes vos données avec « Supprimer mon compte ».</li>
          </ul>
          <p className={p}>
            Pour toute autre demande, écrivez à l'adresse de contact ci-dessus. Vous pouvez aussi
            adresser une réclamation à la CNIL (www.cnil.fr).
          </p>

          <h3 className={h3}>Sécurité</h3>
          <p className={p}>
            Les mots de passe sont chiffrés, la connexion expire automatiquement au bout d'une heure,
            et toutes les informations envoyées à l'application sont vérifiées avant d'être enregistrées.
          </p>
        </section>

        <section id="cookies" className="space-y-3" aria-labelledby="cookies-title">
          <h2 id="cookies-title" className={h2}>Cookies</h2>
          <p className={p}>
            MonSuiviAuto n'utilise aucun cookie publicitaire ni aucun outil de mesure d'audience.
          </p>
          <p className={p}>
            Pour vous garder connecté, l'application enregistre votre jeton de connexion dans le stockage
            local de votre navigateur. Ce stockage est strictement nécessaire au fonctionnement du service :
            selon les règles de la CNIL, il ne demande donc pas de consentement, c'est pourquoi aucun bandeau
            cookies n'est affiché. Il est effacé dès que vous vous déconnectez.
          </p>
        </section>
      </main>
    </div>
  )
}
