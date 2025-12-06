import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';

export const metadata = {
  title: 'Politique de Confidentialité - CCMALL | Qweedy Labs',
  description: 'Politique de confidentialité de CCMALL. Découvrez comment nous collectons, utilisons et protégeons vos données personnelles.',
};

export default function PrivacyPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 px-6 bg-gray-50 min-h-screen">
        <div className="container mx-auto max-w-4xl">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Politique de Confidentialité
            </h1>
            <p className="text-gray-600 mb-8">
              <strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            <div className="prose prose-lg max-w-none">
              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Chez Qweedy Labs (« nous », « notre », « nos »), nous accordons une grande importance à la protection de vos données personnelles. 
                  Cette politique de confidentialité décrit comment nous collectons, utilisons, stockons et protégeons vos informations dans le cadre 
                  de l&apos;utilisation de l&apos;application CCMALL (ci-après « le Service »).
                </p>
                <p className="text-gray-700 leading-relaxed">
                  En utilisant CCMALL, vous acceptez les pratiques décrites dans cette politique de confidentialité. Si vous n&apos;acceptez pas cette politique, 
                  veuillez ne pas utiliser notre Service.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Collecte des Informations</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous collectons les types d&apos;informations suivants lorsque vous utilisez CCMALL :
                </p>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1. Informations fournies par l&apos;utilisateur</h3>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li><strong>Informations de compte :</strong> nom, adresse e-mail, numéro de téléphone, nom d&apos;entreprise, adresse postale</li>
                  <li><strong>Informations de paiement :</strong> informations de facturation et de paiement (traitées par des prestataires de services de paiement tiers sécurisés)</li>
                  <li><strong>Informations de profil :</strong> photo de profil, préférences de communication, paramètres de compte</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2. Données de communication WhatsApp</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour permettre l&apos;envoi et la réception de messages WhatsApp dans le but de vendre des produits ou services, nous collectons :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Le contenu des messages envoyés et reçus via WhatsApp</li>
                  <li>Les métadonnées associées aux communications (horodatage, numéros de téléphone, statuts de livraison)</li>
                  <li>Les informations sur les contacts avec lesquels vous communiquez</li>
                  <li>Les fichiers multimédias partagés dans les conversations (images, documents, etc.)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.3. Données de campagnes publicitaires</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour la gestion et le pilotage de campagnes publicitaires depuis d&apos;autres sites, nous collectons :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Les paramètres et configurations de vos campagnes publicitaires</li>
                  <li>Les données de performance et d&apos;analyse des campagnes</li>
                  <li>Les informations sur les audiences ciblées</li>
                  <li>Les budgets et dépenses publicitaires</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.4. Informations techniques</h3>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Adresse IP, type de navigateur, système d&apos;exploitation</li>
                  <li>Identifiants d&apos;appareil, cookies et technologies similaires</li>
                  <li>Journaux d&apos;activité et données d&apos;utilisation du Service</li>
                  <li>Informations sur les erreurs et les performances</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. Utilisation des Informations</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous utilisons vos informations pour les finalités suivantes :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li><strong>Fourniture du Service :</strong> permettre l&apos;envoi et la réception de messages WhatsApp pour la vente de produits ou services, 
                  et gérer vos campagnes publicitaires depuis d&apos;autres sites</li>
                  <li><strong>Amélioration du Service :</strong> analyser l&apos;utilisation pour améliorer nos fonctionnalités et votre expérience</li>
                  <li><strong>Communication :</strong> vous envoyer des notifications, des mises à jour et des informations importantes concernant le Service</li>
                  <li><strong>Sécurité :</strong> détecter et prévenir la fraude, les abus et les activités illégales</li>
                  <li><strong>Conformité légale :</strong> respecter nos obligations légales et réglementaires, y compris les exigences de Meta pour l&apos;utilisation de WhatsApp Business API</li>
                  <li><strong>Support client :</strong> répondre à vos demandes et fournir un support technique</li>
                  <li><strong>Facturation :</strong> traiter les paiements et gérer votre abonnement</li>
                </ul>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Partage des Informations</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous ne vendons jamais vos données personnelles. Nous partageons vos informations uniquement dans les circonstances suivantes :
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.1. Prestataires de services</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous pouvons partager vos données avec des prestataires de services tiers qui nous assistent dans la fourniture du Service, notamment :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Meta (Facebook) pour l&apos;intégration avec WhatsApp Business API</li>
                  <li>Prestataires d&apos;hébergement et d&apos;infrastructure cloud</li>
                  <li>Services de paiement et de traitement des transactions</li>
                  <li>Services d&apos;analyse et de suivi des performances</li>
                  <li>Services de support client et de communication</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Tous nos prestataires sont soumis à des contrats stricts garantissant la confidentialité et la sécurité de vos données, 
                  et ne peuvent utiliser vos informations que dans le cadre de la fourniture de leurs services.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.2. Conformité légale</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous pouvons divulguer vos informations si la loi l&apos;exige, ou si nous pensons de bonne foi qu&apos;une telle divulgation est nécessaire pour :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Répondre à une demande légale, une ordonnance judiciaire ou un processus judiciaire</li>
                  <li>Protéger nos droits, votre sécurité ou celle d&apos;autrui</li>
                  <li>Enquêter sur une fraude ou un problème de sécurité</li>
                  <li>Se conformer aux exigences réglementaires</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.3. Transferts d&apos;entreprise</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  En cas de fusion, acquisition ou vente d&apos;actifs, vos données personnelles peuvent être transférées à la partie acquéreuse, 
                  sous réserve que cette partie continue à respecter cette politique de confidentialité.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Sécurité des Données</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données contre tout accès non autorisé, 
                  altération, divulgation ou destruction, notamment :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>Chiffrement des données en transit et au repos (SSL/TLS, AES-256)</li>
                  <li>Authentification à deux facteurs pour les comptes utilisateurs</li>
                  <li>Contrôles d&apos;accès stricts et authentification basée sur les rôles</li>
                  <li>Surveillance continue de la sécurité et détection des intrusions</li>
                  <li>Sauvegardes régulières et plans de reprise après sinistre</li>
                  <li>Formation régulière de notre personnel sur la sécurité des données</li>
                  <li>Audits de sécurité périodiques et tests de pénétration</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Bien que nous mettions tout en œuvre pour protéger vos données, aucun système n&apos;est totalement sécurisé. 
                  Nous ne pouvons garantir une sécurité absolue, mais nous nous engageons à notifier rapidement les utilisateurs 
                  en cas de violation de données conformément aux exigences légales.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Conservation des Données</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous conservons vos données personnelles aussi longtemps que nécessaire pour fournir le Service et respecter nos obligations légales. 
                  Les critères de conservation incluent :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li>La durée de votre compte actif sur CCMALL</li>
                  <li>Les exigences légales et réglementaires (par exemple, conservation des données de facturation)</li>
                  <li>La résolution de litiges et l&apos;application de nos accords</li>
                  <li>Les besoins opérationnels et commerciaux légitimes</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Lorsque vous supprimez votre compte, nous supprimerons ou anonymiserons vos données personnelles dans un délai raisonnable, 
                  sauf si la loi nous oblige à les conserver plus longtemps.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Vos Droits (RGPD)</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Conformément au Règlement Général sur la Protection des Données (RGPD) et aux lois applicables, vous disposez des droits suivants :
                </p>
                <ul className="list-disc pl-6 text-gray-700 space-y-2 mb-4">
                  <li><strong>Droit d&apos;accès :</strong> vous pouvez demander une copie de vos données personnelles que nous détenons</li>
                  <li><strong>Droit de rectification :</strong> vous pouvez corriger vos données personnelles inexactes ou incomplètes</li>
                  <li><strong>Droit à l&apos;effacement :</strong> vous pouvez demander la suppression de vos données personnelles dans certaines circonstances</li>
                  <li><strong>Droit à la limitation du traitement :</strong> vous pouvez demander la limitation du traitement de vos données</li>
                  <li><strong>Droit à la portabilité :</strong> vous pouvez recevoir vos données dans un format structuré et les transférer à un autre prestataire</li>
                  <li><strong>Droit d&apos;opposition :</strong> vous pouvez vous opposer au traitement de vos données pour des motifs légitimes</li>
                  <li><strong>Droit de retirer votre consentement :</strong> lorsque le traitement est basé sur votre consentement</li>
                </ul>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour exercer ces droits, veuillez nous contacter à <a href="mailto:privacy@qweedylabs.com" className="text-indigo-600 hover:underline">privacy@qweedylabs.com</a>. 
                  Nous répondrons à votre demande dans un délai d&apos;un mois.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vous avez également le droit de déposer une plainte auprès de l&apos;autorité de contrôle compétente (CNIL en France) 
                  si vous estimez que le traitement de vos données personnelles viole le RGPD.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Cookies et Technologies Similaires</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous utilisons des cookies et des technologies similaires pour améliorer votre expérience, analyser l&apos;utilisation du Service et personnaliser le contenu. 
                  Vous pouvez gérer vos préférences de cookies via les paramètres de votre navigateur.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour plus d&apos;informations, consultez notre <Link href="/#cookies" className="text-indigo-600 hover:underline">Politique des Cookies</Link>.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Transferts Internationaux</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Vos données peuvent être transférées et stockées dans des pays en dehors de l&apos;Espace économique européen (EEE). 
                  Lorsque nous effectuons de tels transferts, nous nous assurons que des garanties appropriées sont en place, 
                  notamment des clauses contractuelles types approuvées par la Commission européenne.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Protection des Mineurs</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  CCMALL n&apos;est pas destiné aux personnes de moins de 18 ans. Nous ne collectons pas sciemment de données personnelles auprès de mineurs. 
                  Si nous apprenons qu&apos;un mineur nous a fourni des données personnelles, nous supprimerons ces informations dans les plus brefs délais.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Modifications de la Politique de Confidentialité</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous pouvons mettre à jour cette politique de confidentialité de temps à autre pour refléter les changements dans nos pratiques 
                  ou pour d&apos;autres raisons opérationnelles, légales ou réglementaires. Nous vous informerons de tout changement matériel en publiant 
                  la nouvelle politique sur cette page avec une date de mise à jour révisée.
                </p>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Nous vous encourageons à consulter régulièrement cette page pour rester informé de la façon dont nous protégeons vos données.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Pour toute question, préoccupation ou demande concernant cette politique de confidentialité ou nos pratiques de traitement des données, 
                  veuillez nous contacter :
                </p>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-700 mb-2"><strong>Qweedy Labs</strong></p>
                  <p className="text-gray-700 mb-2">Email : <a href="mailto:privacy@qweedylabs.com" className="text-indigo-600 hover:underline">privacy@qweedylabs.com</a></p>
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

