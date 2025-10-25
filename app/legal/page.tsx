'use client';

import { Scale, FileText, Shield } from 'lucide-react';
import { motion } from 'framer-motion';

export default function LegalPage() {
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
            <Scale className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-gray-900 mb-6">Mentions Légales</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Informations légales concernant Green Energy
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
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">1. Éditeur du site</h2>
              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-gray-700 mb-2">
                  <strong>Raison sociale :</strong> Green Energy SARL
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Siège social :</strong> 123 Boulevard Mohammed V, Casablanca, Maroc
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Capital social :</strong> 100 000 MAD
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Numéro d'immatriculation :</strong> RC 123456
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Email :</strong> contact@greenenergy.com
                </p>
                <p className="text-gray-700">
                  <strong>Téléphone :</strong> +212 5 22 XX XX XX
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">2. Directeur de publication</h2>
              <p className="text-gray-700">
                Le directeur de la publication du site est Monsieur/Madame [Nom], en qualité de Gérant de Green Energy SARL.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">3. Hébergement</h2>
              <div className="bg-gray-50 p-6 rounded-xl">
                <p className="text-gray-700 mb-2">
                  <strong>Hébergeur :</strong> Vercel Inc.
                </p>
                <p className="text-gray-700 mb-2">
                  <strong>Adresse :</strong> 340 S Lemon Ave #4133, Walnut, CA 91789, USA
                </p>
                <p className="text-gray-700">
                  <strong>Site web :</strong> https://vercel.com
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">4. Propriété intellectuelle</h2>
              <p className="text-gray-700 mb-4">
                L'ensemble du contenu de ce site (textes, images, vidéos, logos, icônes, etc.) est la propriété exclusive de Green Energy SARL ou de ses partenaires. Toute reproduction, distribution, modification, adaptation, retransmission ou publication de ces différents éléments est strictement interdite sans l'accord exprès par écrit de Green Energy SARL.
              </p>
              <p className="text-gray-700">
                La marque "Green Energy" ainsi que tous les logos figurant sur le site sont des marques déposées. Toute reproduction totale ou partielle de ces marques sans autorisation préalable et écrite de Green Energy SARL est prohibée.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">5. Responsabilité</h2>
              <p className="text-gray-700 mb-4">
                Green Energy SARL s'efforce d'assurer l'exactitude et la mise à jour des informations diffusées sur ce site. Toutefois, Green Energy SARL ne peut garantir l'exactitude, la précision ou l'exhaustivité des informations mises à disposition sur ce site.
              </p>
              <p className="text-gray-700 mb-4">
                Les calculs et dimensionnements fournis par notre plateforme sont basés sur des algorithmes et des données météorologiques. Ils sont fournis à titre indicatif et ne sauraient remplacer une étude technique détaillée réalisée par un professionnel qualifié.
              </p>
              <p className="text-gray-700">
                Green Energy SARL ne pourra être tenue responsable des dommages directs ou indirects résultant de l'utilisation de ce site ou des informations qui y sont contenues.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">6. Liens hypertextes</h2>
              <p className="text-gray-700 mb-4">
                Le site peut contenir des liens hypertextes vers d'autres sites. Green Energy SARL n'exerce aucun contrôle sur ces sites et décline toute responsabilité quant à leur contenu.
              </p>
              <p className="text-gray-700">
                La création de liens hypertextes vers le site www.greenenergy.com nécessite l'autorisation préalable de Green Energy SARL.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">7. Cookies</h2>
              <p className="text-gray-700 mb-4">
                Le site utilise des cookies pour améliorer l'expérience utilisateur et analyser le trafic. En naviguant sur ce site, vous acceptez l'utilisation de cookies conformément à notre politique de confidentialité.
              </p>
              <p className="text-gray-700">
                Vous pouvez configurer votre navigateur pour refuser les cookies, mais certaines fonctionnalités du site pourraient ne pas fonctionner correctement.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">8. Droit applicable</h2>
              <p className="text-gray-700">
                Les présentes mentions légales sont régies par le droit marocain. Tout litige relatif à l'utilisation du site www.greenenergy.com sera soumis à la compétence exclusive des tribunaux de Casablanca.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">9. Modifications</h2>
              <p className="text-gray-700">
                Green Energy SARL se réserve le droit de modifier les présentes mentions légales à tout moment. Les utilisateurs sont invités à les consulter régulièrement.
              </p>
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
