'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Download, Share2, Printer } from 'lucide-react';
import { motion } from 'framer-motion';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useAuth } from '@/contexts/AuthContext';
import { useProjects } from '@/contexts/ProjectContext';

export default function ResultsPage() {
  const router = useRouter();
  const params = useParams();
  const { user, isLoading: authLoading } = useAuth();
  const { getProject } = useProjects();
  const [project, setProject] = useState<any>(null);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth');
      return;
    }

    if (params.id) {
      const foundProject = getProject(params.id as string);
      if (foundProject) {
        setProject(foundProject);
      } else {
        router.push('/dashboard');
      }
    }
  }, [params.id, user, authLoading, router, getProject]);

  if (authLoading || !user || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const monthlyData = project.results.monthlyProduction.map((value: number, index: number) => ({
    month: ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'][index],
    production: Math.round(value),
  }));

  const handleDownloadPDF = async () => {
    const element = document.getElementById('results-content');
    if (!element) return;

    const canvas = await html2canvas(element, {
      scale: 2,
      logging: false,
      useCORS: true,
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
    pdf.save(`${project.name}-calcul.pdf`);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-between items-center mb-8">
            <button
              onClick={() => router.push('/dashboard')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Retour au dashboard
            </button>

            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all"
              >
                <Printer className="h-5 w-5 mr-2" />
                Imprimer
              </button>
              <button
                onClick={handleDownloadPDF}
                className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all"
              >
                <Download className="h-5 w-5 mr-2" />
                Télécharger PDF
              </button>
            </div>
          </div>

          <div id="results-content" className="bg-white rounded-2xl shadow-lg p-8">
            <div className="border-b pb-6 mb-6">
              <h1 className="text-3xl font-bold text-gray-900 mb-2">{project.name}</h1>
              <p className="text-gray-600">
                {project.location} • {new Date(project.createdAt).toLocaleDateString('fr-FR')}
              </p>
              <span
                className={`inline-block mt-3 px-4 py-1 rounded-full text-sm font-semibold ${
                  project.type === 'on-grid'
                    ? 'bg-blue-100 text-blue-600'
                    : project.type === 'off-grid'
                    ? 'bg-yellow-100 text-yellow-600'
                    : 'bg-purple-100 text-purple-600'
                }`}
              >
                {project.type}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl"
              >
                <p className="text-sm text-gray-600 mb-2">Production annuelle</p>
                <p className="text-3xl font-bold text-green-600">
                  {Math.round(project.results.estimatedProduction).toLocaleString()} kWh
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.2 }}
                className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl"
              >
                <p className="text-sm text-gray-600 mb-2">Rendement</p>
                <p className="text-3xl font-bold text-blue-600">
                  {(project.results.efficiency * 100).toFixed(0)}%
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 }}
                className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl"
              >
                <p className="text-sm text-gray-600 mb-2">Coût estimé</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {Math.round(project.results.cost).toLocaleString()} €
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.4 }}
                className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-xl"
              >
                <p className="text-sm text-gray-600 mb-2">ROI</p>
                <p className="text-3xl font-bold text-purple-600">
                  {(project.results.roi * 100).toFixed(1)}%
                </p>
              </motion.div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Production mensuelle
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={monthlyData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="production"
                      stroke="#16a34a"
                      strokeWidth={2}
                      name="Production (kWh)"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="bg-gray-50 p-6 rounded-xl"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Comparaison trimestrielle
                </h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart
                    data={[
                      {
                        trimestre: 'T1',
                        production: monthlyData.slice(0, 3).reduce((sum: number, m: any) => sum + m.production, 0),
                      },
                      {
                        trimestre: 'T2',
                        production: monthlyData.slice(3, 6).reduce((sum: number, m: any) => sum + m.production, 0),
                      },
                      {
                        trimestre: 'T3',
                        production: monthlyData.slice(6, 9).reduce((sum: number, m: any) => sum + m.production, 0),
                      },
                      {
                        trimestre: 'T4',
                        production: monthlyData.slice(9, 12).reduce((sum: number, m: any) => sum + m.production, 0),
                      },
                    ]}
                  >
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="trimestre" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="production" fill="#16a34a" name="Production (kWh)" />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-gray-50 p-6 rounded-xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-6">
                Dimensionnement du système
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Nombre de panneaux</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {project.results.panelCount} unités
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 mb-2">Taille de l'onduleur</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {project.results.inverterSize.toFixed(1)} kW
                  </p>
                </div>
                {project.results.batteryCapacity && (
                  <div>
                    <p className="text-sm text-gray-600 mb-2">Capacité des batteries</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {project.results.batteryCapacity.toFixed(0)} kWh
                    </p>
                  </div>
                )}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-8 bg-gradient-to-r from-green-50 to-yellow-50 p-6 rounded-xl"
            >
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Informations du projet
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-gray-600">Client</p>
                  <p className="font-semibold text-gray-900">
                    {project.data.generalInfo.clientName || 'Non spécifié'}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Date du projet</p>
                  <p className="font-semibold text-gray-900">
                    {new Date(project.data.generalInfo.date).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                {project.type === 'pompage' ? (
                  <>
                    <div>
                      <p className="text-sm text-gray-600">Débit de la pompe</p>
                      <p className="font-semibold text-gray-900">
                        {project.data.technicalData.pumpFlow} m³/h
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Hauteur manométrique</p>
                      <p className="font-semibold text-gray-900">
                        {project.data.technicalData.pumpHead} m
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <p className="text-sm text-gray-600">Puissance installée</p>
                      <p className="font-semibold text-gray-900">
                        {project.data.technicalData.power} kWc
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Consommation journalière</p>
                      <p className="font-semibold text-gray-900">
                        {project.data.technicalData.consumption} kWh/jour
                      </p>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
