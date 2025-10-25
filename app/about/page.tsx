'use client';

import { Sun, Target, Users, Award, Zap, Leaf } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AboutPage() {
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
            <Sun className="h-16 w-16 text-green-600 mx-auto mb-6" />
            <h1 className="text-5xl font-bold text-gray-900 mb-6">À propos de Green Energy</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Nous sommes dédiés à la promotion de l'énergie solaire et à la facilitation de la transition énergétique à travers des outils professionnels et accessibles.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Notre Mission</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Rendre l'énergie solaire accessible à tous en fournissant des outils de calcul précis et professionnels pour dimensionner et optimiser les installations photovoltaïques.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-50 to-green-100 p-8 rounded-2xl"
            >
              <Target className="h-12 w-12 text-green-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Vision</h3>
              <p className="text-gray-600">
                Devenir la référence mondiale pour le dimensionnement et la planification de projets solaires, en offrant des solutions innovantes et fiables.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-8 rounded-2xl"
            >
              <Users className="h-12 w-12 text-yellow-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Notre Équipe</h3>
              <p className="text-gray-600">
                Une équipe passionnée d'ingénieurs et d'experts en énergie renouvelable, dédiée à l'innovation et à l'excellence.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl"
            >
              <Award className="h-12 w-12 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Nos Valeurs</h3>
              <p className="text-gray-600">
                Excellence, innovation, durabilité et engagement envers un avenir énergétique propre et accessible.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Pourquoi Green Energy?</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div className="flex items-start mb-6">
                <div className="bg-green-600 p-3 rounded-lg mr-4">
                  <Zap className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Calculs Précis et Fiables
                  </h3>
                  <p className="text-gray-600">
                    Nos algorithmes sont basés sur des données météorologiques réelles et des standards internationaux pour garantir la précision de vos dimensionnements.
                  </p>
                </div>
              </div>

              <div className="flex items-start mb-6">
                <div className="bg-green-600 p-3 rounded-lg mr-4">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Engagement Environnemental
                  </h3>
                  <p className="text-gray-600">
                    Nous croyons en un avenir durable et travaillons chaque jour pour faciliter l'adoption de l'énergie solaire dans le monde entier.
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="bg-green-600 p-3 rounded-lg mr-4">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Support Expert
                  </h3>
                  <p className="text-gray-600">
                    Notre équipe d'experts est disponible pour vous accompagner dans tous vos projets solaires, de la conception à la réalisation.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-green-400 to-yellow-400 rounded-2xl p-12 flex items-center justify-center"
            >
              <div className="text-center text-white">
                <Sun className="h-32 w-32 mx-auto mb-6 animate-pulse" />
                <h3 className="text-3xl font-bold mb-4">Plus de 1000 projets</h3>
                <p className="text-xl">réalisés avec succès</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-r from-green-600 to-green-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold mb-6">Notre Engagement</h2>
            <p className="text-xl text-green-100 max-w-3xl mx-auto mb-8">
              Nous nous engageons à fournir des outils de qualité professionnelle, constamment mis à jour avec les dernières technologies et normes de l'industrie solaire.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div>
                <p className="text-5xl font-bold mb-2">99.9%</p>
                <p className="text-green-100">Précision des calculs</p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">24/7</p>
                <p className="text-green-100">Support disponible</p>
              </div>
              <div>
                <p className="text-5xl font-bold mb-2">100%</p>
                <p className="text-green-100">Satisfaction client</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Documentation et API
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Accédez à notre documentation complète et à notre API pour intégrer nos outils de calcul dans vos propres applications.
            </p>
            <div className="flex justify-center gap-4">
              <button className="px-8 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all">
                Documentation
              </button>
              <button className="px-8 py-3 border-2 border-green-600 text-green-600 font-semibold rounded-lg hover:bg-green-50 transition-all">
                API Reference
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
