'use client';

import { Shield, Lock, Eye, Database } from 'lucide-react';
import { motion } from 'framer-motion';

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-green-50 to-yellow-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <Shield className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Politique de Confidentialité</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Votre vie privée est importante pour nous
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-12"
          >
            <div className="bg-blue-50 border-l-4 border-blue-600 p-6 rounded-r-xl">
              <p className="text-gray-700">
                Green Energy SARL s'engage à protéger la confidentialité de vos données personnelles. Cette politique de confidentialité explique comment nous collectons, utilisons, partageons et protégeons vos informations personnelles.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Données collectées</h2>
              <p className="text-gray-700 mb-4">
                Nous collectons les types de données suivants :
              </p>
              <div className="bg-gray-50 p-6 rounded-xl space-y-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Données d'identification
                  </h3>
                  <p className="text-gray-700">
                    Nom, prénom, adresse email, numéro de téléphone, nom de l'entreprise
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Données de projet
                  </h3>
                  <p className="text-gray-700">
                    Informations techniques relatives à vos projets solaires (puissance, localisation, consommation, etc.)
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    Données de navigation
                  </h3>
                  <p className="text-gray-700">
                    Adresse IP, type de navigateur, pages visitées, durée de visite, cookies
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Utilisation des données</h2>
              <p className="text-gray-700 mb-4">
                Vos données personnelles sont utilisées pour :
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-3 mt-1">
                    <Lock className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    Créer et gérer votre compte utilisateur
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-3 mt-1">
                    <Lock className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    Fournir nos services de calcul et de dimensionnement solaire
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-3 mt-1">
                    <Lock className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    Sauvegarder vos projets et préférences
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-3 mt-1">
                    <Lock className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    Améliorer nos services et développer de nouvelles fonctionnalités
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-3 mt-1">
                    <Lock className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    Vous envoyer des communications relatives à votre compte et nos services
                  </p>
                </li>
                <li className="flex items-start">
                  <div className="bg-green-100 p-2 rounded-lg mr-3 mt-1">
                    <Lock className="h-4 w-4 text-green-600" />
                  </div>
                  <p className="text-gray-700">
                    Assurer la sécurité de notre plateforme et prévenir les fraudes
                  </p>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Partage des données</h2>
              <p className="text-gray-700 mb-4">
                Nous ne vendons jamais vos données personnelles. Nous pouvons partager vos données uniquement dans les cas suivants :
              </p>
              <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                <p className="text-gray-700">
                  <strong>• Prestataires de services :</strong> Nous travaillons avec des prestataires tiers pour l'hébergement, l'analyse et le support technique
                </p>
                <p className="text-gray-700">
                  <strong>• Obligations légales :</strong> Si la loi l'exige ou pour protéger nos droits légaux
                </p>
                <p className="text-gray-700">
                  <strong>• Avec votre consentement :</strong> Dans tout autre cas, uniquement avec votre autorisation explicite
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Sécurité des données</h2>
              <p className="text-gray-700 mb-4">
                Nous mettons en œuvre des mesures de sécurité techniques et organisationnelles appropriées pour protéger vos données personnelles :
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl">
                  <Database className="h-8 w-8 text-green-600 mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Chiffrement
                  </h3>
                  <p className="text-gray-700">
                    Toutes les données sont chiffrées en transit et au repos
                  </p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl">
                  <Lock className="h-8 w-8 text-blue-600 mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Accès restreint
                  </h3>
                  <p className="text-gray-700">
                    Accès limité aux seules personnes autorisées
                  </p>
                </div>
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl">
                  <Shield className="h-8 w-8 text-yellow-600 mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Surveillance
                  </h3>
                  <p className="text-gray-700">
                    Surveillance continue de la sécurité de nos systèmes
                  </p>
                </div>
                <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl">
                  <Eye className="h-8 w-8 text-purple-600 mb-3" />
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Audits réguliers
                  </h3>
                  <p className="text-gray-700">
                    Audits de sécurité et tests de pénétration réguliers
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Vos droits</h2>
              <p className="text-gray-700 mb-4">
                Conformément à la législation en vigueur, vous disposez des droits suivants :
              </p>
              <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                <p className="text-gray-700">
                  <strong>• Droit d'accès :</strong> Vous pouvez demander l'accès à vos données personnelles
                </p>
                <p className="text-gray-700">
                  <strong>• Droit de rectification :</strong> Vous pouvez demander la correction de données inexactes
                </p>
                <p className="text-gray-700">
                  <strong>• Droit à l'effacement :</strong> Vous pouvez demander la suppression de vos données
                </p>
                <p className="text-gray-700">
                  <strong>• Droit à la portabilité :</strong> Vous pouvez demander le transfert de vos données
                </p>
                <p className="text-gray-700">
                  <strong>• Droit d'opposition :</strong> Vous pouvez vous opposer au traitement de vos données
                </p>
                <p className="text-gray-700">
                  <strong>• Droit de limitation :</strong> Vous pouvez demander la limitation du traitement
                </p>
              </div>
              <p className="text-gray-700 mt-4">
                Pour exercer ces droits, contactez-nous à : <a href="mailto:privacy@greenenergy.com" className="text-green-600 hover:text-green-700 font-semibold">privacy@greenenergy.com</a>
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Cookies</h2>
              <p className="text-gray-700 mb-4">
                Notre site utilise des cookies pour améliorer votre expérience. Les cookies sont de petits fichiers texte stockés sur votre appareil.
              </p>
              <div className="bg-gray-50 p-6 rounded-xl space-y-3">
                <p className="text-gray-700">
                  <strong>• Cookies essentiels :</strong> Nécessaires au fonctionnement du site
                </p>
                <p className="text-gray-700">
                  <strong>• Cookies de performance :</strong> Pour analyser l'utilisation du site
                </p>
                <p className="text-gray-700">
                  <strong>• Cookies fonctionnels :</strong> Pour mémoriser vos préférences
                </p>
              </div>
              <p className="text-gray-700 mt-4">
                Vous pouvez configurer votre navigateur pour refuser les cookies, mais certaines fonctionnalités pourraient ne pas fonctionner correctement.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Conservation des données</h2>
              <p className="text-gray-700">
                Nous conservons vos données personnelles aussi longtemps que nécessaire pour fournir nos services et respecter nos obligations légales. Les données de projet sont conservées tant que votre compte est actif. Après la suppression de votre compte, vos données sont supprimées dans un délai de 30 jours, sauf obligation légale de conservation.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Transferts internationaux</h2>
              <p className="text-gray-700">
                Vos données peuvent être transférées et stockées dans des pays en dehors du Maroc, notamment pour l'hébergement de notre plateforme. Nous nous assurons que ces transferts sont effectués conformément à la législation applicable et avec des garanties appropriées.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">9. Mineurs</h2>
              <p className="text-gray-700">
                Nos services ne sont pas destinés aux personnes de moins de 18 ans. Nous ne collectons pas sciemment de données personnelles auprès de mineurs.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">10. Modifications</h2>
              <p className="text-gray-700">
                Nous pouvons modifier cette politique de confidentialité à tout moment. Les modifications seront publiées sur cette page avec une date de mise à jour. Nous vous encourageons à consulter régulièrement cette page.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">11. Contact</h2>
              <p className="text-gray-700 mb-4">
                Pour toute question concernant cette politique de confidentialité ou le traitement de vos données personnelles, contactez-nous :
              </p>
              <div className="bg-green-50 p-6 rounded-xl">
                <p className="text-gray-700 mb-2">
                  <strong>Email :</strong> privacy@greenenergy.com
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Adresse :</strong> 123 Boulevard Mohammed V, Casablanca, Maroc
                </p>
                <p className="text-gray-700">
                  <strong>Téléphone :</strong> +212 5 22 XX XX XX
                </p>
              </div>
            </div>

            <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded-r-xl">
              <p className="text-gray-700">
                <strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR')}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
