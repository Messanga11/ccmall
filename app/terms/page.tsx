import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Conditions d\'Utilisation - CCMALL | Qweedy Labs',
  description: 'Conditions d\'utilisation de CCMALL. Découvrez les règles et responsabilités lors de l\'utilisation de notre plateforme.',
};

export default function TermsPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 px-6 bg-gray-50 min-h-screen">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Conditions d&apos;Utilisation
            </h1>
            <p className="text-gray-600 mb-8">
              <strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Acceptation des Conditions</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Bienvenue sur CCMALL, une application développée et exploitée par Qweedy Labs (« nous », « notre », « nos »). 
                  En accédant et en utilisant CCMALL (ci-après « le Service »), vous acceptez d&apos;être lié par les présentes Conditions d&apos;Utilisation. 
                  Si vous n&apos;acceptez pas ces conditions, veuillez ne pas utiliser le Service.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Ces conditions constituent un accord légal entre vous et Qweedy Labs concernant votre utilisation de CCMALL. 
                  Nous nous réservons le droit de modifier ces conditions à tout moment, et votre utilisation continue du Service 
                  après de telles modifications constitue votre acceptation des conditions modifiées.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description du Service</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  CCMALL est une plateforme qui permet aux utilisateurs de :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li><strong>Envoyer et recevoir des messages WhatsApp :</strong> Le Service permet l&apos;envoi et la réception de messages 
                  WhatsApp dans le but de vendre des produits ou services. Cette fonctionnalité utilise l&apos;API WhatsApp Business de Meta, 
                  et est soumise aux conditions d&apos;utilisation de Meta.</li>
                  <li><strong>Lancer et piloter des campagnes publicitaires :</strong> Le Service permet de créer, gérer et optimiser 
                  des campagnes publicitaires depuis une interface centralisée, avec la possibilité de les lancer depuis d&apos;autres sites 
                  et plateformes publicitaires.</li>
                  <li><strong>Gérer les contacts et les interactions :</strong> Organisation et gestion de votre base de contacts, 
                  suivi des conversations et des transactions.</li>
                  <li><strong>Analyser les performances :</strong> Accès à des tableaux de bord et des rapports détaillés sur vos 
                  communications et campagnes publicitaires.</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous nous réservons le droit de modifier, suspendre ou interrompre tout ou partie du Service à tout moment, 
                  avec ou sans préavis, pour des raisons de maintenance, de mise à jour ou pour toute autre raison.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Éligibilité et Comptes Utilisateur</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">3.1. Éligibilité</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour utiliser CCMALL, vous devez :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Être âgé d&apos;au moins 18 ans ou avoir l&apos;âge légal dans votre juridiction</li>
                  <li>Avoir la capacité légale de conclure des contrats contraignants</li>
                  <li>Fournir des informations exactes, complètes et à jour lors de l&apos;inscription</li>
                  <li>Maintenir la sécurité de votre compte et de vos identifiants</li>
                  <li>Être responsable de toutes les activités qui se produisent sous votre compte</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">3.2. Création de Compte</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour utiliser certaines fonctionnalités du Service, vous devez créer un compte. Vous vous engagez à :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Fournir des informations exactes et complètes</li>
                  <li>Mettre à jour vos informations en cas de changement</li>
                  <li>Maintenir la confidentialité de votre mot de passe et de vos identifiants</li>
                  <li>Nous notifier immédiatement de tout accès non autorisé à votre compte</li>
                  <li>Ne pas partager votre compte avec des tiers</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">3.3. Suspension et Résiliation</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous nous réservons le droit de suspendre ou de résilier votre compte à tout moment, avec ou sans préavis, 
                  si vous violez ces Conditions d&apos;Utilisation ou si nous avons des raisons de croire que vous utilisez le Service 
                  de manière frauduleuse ou illégale.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Utilisation Acceptable</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.1. Utilisations Autorisées</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous pouvez utiliser CCMALL uniquement à des fins légales et conformément à ces Conditions d&apos;Utilisation. 
                  Vous vous engagez à utiliser le Service de manière responsable et conforme aux lois applicables.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.2. Utilisations Interdites</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Il est strictement interdit d&apos;utiliser CCMALL pour :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Envoyer des messages spam, non sollicités ou malveillants via WhatsApp</li>
                  <li>Violer les droits de propriété intellectuelle d&apos;autrui</li>
                  <li>Transmettre des contenus illégaux, diffamatoires, obscènes, offensants ou nuisibles</li>
                  <li>Harceler, menacer ou intimider d&apos;autres utilisateurs ou tiers</li>
                  <li>Collecter des données personnelles sans consentement approprié</li>
                  <li>Utiliser le Service pour des activités frauduleuses ou trompeuses</li>
                  <li>Tenter d&apos;accéder de manière non autorisée au Service ou à ses systèmes</li>
                  <li>Interférer avec le fonctionnement du Service ou des serveurs</li>
                  <li>Utiliser des robots, scripts automatisés ou autres moyens pour accéder au Service</li>
                  <li>Violer les conditions d&apos;utilisation de Meta/WhatsApp Business API</li>
                  <li>Lancer des campagnes publicitaires qui violent les lois ou réglementations applicables</li>
                  <li>Utiliser le Service d&apos;une manière qui pourrait endommager, désactiver ou surcharger nos systèmes</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.3. Conformité avec les Règles de Meta</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  L&apos;utilisation de WhatsApp via CCMALL est soumise aux Conditions d&apos;Utilisation et aux Politiques de Meta. 
                  Vous vous engagez à respecter toutes les règles et politiques de Meta, notamment :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Les Conditions d&apos;Utilisation de WhatsApp Business</li>
                  <li>La Politique de Confidentialité de Meta</li>
                  <li>Les Politiques de Messagerie Commerciale</li>
                  <li>Toute autre politique applicable de Meta</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Toute violation des règles de Meta peut entraîner la suspension ou la résiliation de votre accès à CCMALL.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Contenu Utilisateur</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">5.1. Votre Contenu</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous conservez tous les droits de propriété sur le contenu que vous créez, téléchargez ou transmettez via CCMALL 
                  (« Votre Contenu »). En utilisant le Service, vous accordez à Qweedy Labs une licence mondiale, non exclusive, 
                  transférable et sous-licenciable pour utiliser, reproduire, modifier et distribuer Votre Contenu uniquement dans 
                  le cadre de la fourniture et de l&apos;amélioration du Service.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">5.2. Responsabilité du Contenu</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous êtes seul responsable de Votre Contenu et de son utilisation via CCMALL. Vous garantissez que :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Vous avez tous les droits nécessaires pour utiliser et partager Votre Contenu</li>
                  <li>Votre Contenu ne viole aucun droit de propriété intellectuelle ou autre droit d&apos;autrui</li>
                  <li>Votre Contenu est conforme aux lois applicables et aux présentes Conditions</li>
                  <li>Votre Contenu ne contient pas de virus, logiciels malveillants ou code nuisible</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">5.3. Suppression de Contenu</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous nous réservons le droit de supprimer, modifier ou refuser de distribuer tout contenu qui, à notre seule discrétion, 
                  viole ces Conditions ou qui est illégal, offensant ou nuisible.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Propriété Intellectuelle</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Tous les contenus, fonctionnalités et éléments de CCMALL, y compris mais sans s&apos;y limiter, le texte, les graphiques, 
                  les logos, les icônes, les images, les clips audio, les téléchargements numériques et les compilations de données, 
                  sont la propriété de Qweedy Labs ou de ses partenaires et sont protégés par les lois sur le droit d&apos;auteur, les marques 
                  de commerce et autres lois sur la propriété intellectuelle.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Le nom « CCMALL », le logo CCMALL et tous les noms de produits et services associés sont des marques de commerce de Qweedy Labs. 
                  Vous ne pouvez pas utiliser ces marques sans notre autorisation écrite préalable.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous ne pouvez pas reproduire, distribuer, modifier, créer des œuvres dérivées, afficher publiquement, exécuter publiquement, 
                  republier, télécharger, stocker ou transmettre tout matériel de notre Service sans notre autorisation écrite préalable.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Tarification et Paiement</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">7.1. Tarifs</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  L&apos;utilisation de certaines fonctionnalités de CCMALL peut être soumise à des frais d&apos;abonnement. 
                  Les tarifs actuels sont disponibles sur notre site web et peuvent être modifiés à tout moment. 
                  Nous vous informerons de tout changement de tarif avec un préavis raisonnable.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">7.2. Paiement</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous acceptez de payer tous les frais associés à votre utilisation du Service selon les tarifs en vigueur. 
                  Les paiements sont traités par des prestataires de services de paiement tiers sécurisés. 
                  Vous êtes responsable de fournir des informations de paiement exactes et à jour.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">7.3. Remboursements</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Les remboursements sont traités conformément à notre politique de remboursement, disponible sur demande. 
                  En général, les remboursements ne sont pas disponibles pour les abonnements mensuels déjà facturés, 
                  sauf dans des circonstances exceptionnelles à notre seule discrétion.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">7.4. Résiliation d&apos;Abonnement</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous pouvez résilier votre abonnement à tout moment. La résiliation prendra effet à la fin de la période de facturation en cours. 
                  Aucun remboursement ne sera accordé pour la période en cours, sauf indication contraire.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Limitation de Responsabilité</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  DANS LA MESURE MAXIMALE PERMISE PAR LA LOI, QWEEDY LABS ET SES FILIALES, PARTENAIRES, PRESTATAIRES DE SERVICES, 
                  DIRECTEURS, EMPLOYÉS ET AGENTS NE SERONT PAS RESPONSABLES DE TOUT DOMMAGE DIRECT, INDIRECT, ACCESSOIRE, SPÉCIAL, 
                  CONSÉCUTIF OU EXEMPLAIRE, Y COMPRIS MAIS SANS S&apos;Y LIMITER, LES PERTES DE PROFITS, DE DONNÉES, D&apos;UTILISATION, 
                  DE BONNE VOLONTÉ OU AUTRES PERTES INTANGIBLES, RÉSULTANT DE :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Votre utilisation ou votre incapacité à utiliser le Service</li>
                  <li>Toute modification, suspension ou interruption du Service</li>
                  <li>Des erreurs, bugs ou autres défauts dans le Service</li>
                  <li>Des pertes ou dommages résultant de l&apos;utilisation de vos messages WhatsApp ou de vos campagnes publicitaires</li>
                  <li>Des actions ou contenus de tiers, y compris d&apos;autres utilisateurs</li>
                  <li>De toute violation de sécurité ou accès non autorisé à vos données</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  NOTRE RESPONSABILITÉ TOTALE ENVERS VOUS POUR TOUS LES DOMMAGES NE DÉPASSERA PAS LE MONTANT QUE VOUS NOUS AVEZ PAYÉ 
                  POUR LE SERVICE AU COURS DES DOUZE (12) MOIS PRÉCÉDANT LA RÉCLAMATION.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Certaines juridictions ne permettent pas l&apos;exclusion ou la limitation de responsabilité pour les dommages accessoires ou 
                  consécutifs, de sorte que les limitations ci-dessus peuvent ne pas s&apos;appliquer à vous.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Avertissement</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  LE SERVICE EST FOURNI « EN L&apos;ÉTAT » ET « SELON DISPONIBILITÉ », SANS GARANTIE D&apos;AUCUNE SORTE, EXPRESSE OU IMPLICITE, 
                  Y COMPRIS MAIS SANS S&apos;Y LIMITER, LES GARANTIES IMPLICITES DE QUALITÉ MARCHANDE, D&apos;ADÉQUATION À UN USAGE PARTICULIER 
                  ET DE NON-CONTREFAÇON.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous ne garantissons pas que le Service sera ininterrompu, sécurisé, sans erreur ou exempt de virus ou autres composants nuisibles. 
                  Nous ne garantissons pas que les résultats obtenus de l&apos;utilisation du Service seront exacts ou fiables.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Indemnisation</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous acceptez d&apos;indemniser, de défendre et de dégager de toute responsabilité Qweedy Labs, ses filiales, partenaires, 
                  prestataires de services, directeurs, employés et agents contre toutes réclamations, responsabilités, dommages, pertes, 
                  coûts et dépenses (y compris les honoraires d&apos;avocat) résultant de ou liés à :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Votre utilisation du Service</li>
                  <li>Votre violation de ces Conditions d&apos;Utilisation</li>
                  <li>Votre violation de tout droit d&apos;autrui, y compris les droits de propriété intellectuelle</li>
                  <li>Votre Contenu ou toute activité effectuée sous votre compte</li>
                  <li>Votre violation des lois ou réglementations applicables</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Résiliation</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous nous réservons le droit de suspendre ou de résilier votre accès au Service à tout moment, avec ou sans cause, 
                  avec ou sans préavis, pour quelque raison que ce soit, y compris en cas de violation de ces Conditions d&apos;Utilisation.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous pouvez résilier votre compte à tout moment en nous contactant ou via les paramètres de votre compte. 
                  À la résiliation, votre droit d&apos;utiliser le Service cessera immédiatement.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Les dispositions de ces Conditions qui, par leur nature, doivent survivre à la résiliation, 
                  continueront à s&apos;appliquer après la résiliation de votre accès au Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Droit Applicable et Juridiction</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Ces Conditions d&apos;Utilisation sont régies et interprétées conformément aux lois de la France, 
                  sans égard à ses principes de conflits de lois.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Tout litige découlant de ou lié à ces Conditions ou au Service sera soumis à la juridiction exclusive 
                  des tribunaux de Paris, France.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Dispositions Générales</h2>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">13.1. Intégralité de l&apos;Accord</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Ces Conditions d&apos;Utilisation, ainsi que notre Politique de Confidentialité, constituent l&apos;intégralité de l&apos;accord 
                  entre vous et Qweedy Labs concernant l&apos;utilisation du Service.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">13.2. Divisibilité</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Si une disposition de ces Conditions est jugée invalide ou inapplicable, les autres dispositions resteront en vigueur.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">13.3. Renonciation</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Notre défaut d&apos;exercer ou d&apos;appliquer un droit ou une disposition de ces Conditions ne constitue pas une renonciation 
                  à ce droit ou cette disposition.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">13.4. Cession</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous ne pouvez pas céder ou transférer ces Conditions ou vos droits ou obligations sans notre autorisation écrite préalable. 
                  Nous pouvons céder ces Conditions sans restriction.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">14. Modifications des Conditions</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous nous réservons le droit de modifier ces Conditions d&apos;Utilisation à tout moment. 
                  Les modifications seront publiées sur cette page avec une date de mise à jour révisée.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Votre utilisation continue du Service après la publication des modifications constitue votre acceptation des conditions modifiées. 
                  Si vous n&apos;acceptez pas les modifications, vous devez cesser d&apos;utiliser le Service.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous vous encourageons à consulter régulièrement cette page pour rester informé des conditions d&apos;utilisation en vigueur.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">15. Contact</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour toute question concernant ces Conditions d&apos;Utilisation, veuillez nous contacter :
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Qweedy Labs</strong></p>
                  <p className="text-gray-700 mb-2">Email : <a href="mailto:legal@qweedylabs.com" className="text-indigo-600 hover:underline">legal@qweedylabs.com</a></p>
                  <p className="text-gray-700 mb-2">Site web : <a href="https://qweedylabs.com" className="text-indigo-600 hover:underline">qweedylabs.com</a></p>
                  <p className="text-gray-700">Application : CCMALL</p>
                </div>
              </section>
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <Link 
                href="/" 
                className="text-indigo-600 hover:text-indigo-700 font-semibold"
              >
                ← Retour à l&apos;accueil
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

