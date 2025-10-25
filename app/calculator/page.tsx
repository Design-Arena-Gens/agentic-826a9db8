'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Zap, Battery, Droplets } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useProjects } from '@/contexts/ProjectContext';
import { ProjectData } from '@/types';
import { calculateOnGrid, calculateOffGrid, calculatePompage } from '@/lib/calculations';

export default function CalculatorPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { addProject } = useProjects();
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState<'on-grid' | 'off-grid' | 'pompage'>('on-grid');
  const [projectData, setProjectData] = useState<ProjectData>({
    generalInfo: {
      projectName: '',
      location: '',
      clientName: '',
      date: new Date().toISOString().split('T')[0],
    },
    technicalData: {
      power: 0,
      consumption: 0,
      voltage: 220,
      autonomyDays: 2,
      pumpFlow: 10,
      pumpHead: 50,
    },
  });

  useEffect(() => {
    if (!authLoading && !user) {
      router.push('/auth');
    }
  }, [user, authLoading, router]);

  if (authLoading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handlePrevious = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = () => {
    let results;
    if (projectType === 'on-grid') {
      results = calculateOnGrid(projectData);
    } else if (projectType === 'off-grid') {
      results = calculateOffGrid(projectData);
    } else {
      results = calculatePompage(projectData);
    }

    const newProject = {
      userId: user.id,
      name: projectData.generalInfo.projectName,
      type: projectType,
      location: projectData.generalInfo.location,
      data: projectData,
      results,
    };

    addProject(newProject);
    router.push('/dashboard');
  };

  const isStepValid = () => {
    if (step === 1) return projectType !== null;
    if (step === 2) {
      return (
        projectData.generalInfo.projectName &&
        projectData.generalInfo.location &&
        projectData.generalInfo.date
      );
    }
    if (step === 3) {
      if (projectType === 'pompage') {
        return projectData.technicalData.pumpFlow && projectData.technicalData.pumpHead;
      }
      return projectData.technicalData.power && projectData.technicalData.consumption;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-green-600 to-green-700 px-8 py-6">
              <h1 className="text-3xl font-bold text-white">Nouvelle note de calcul</h1>
              <p className="text-green-100 mt-2">Étape {step} sur 4</p>
            </div>

            <div className="flex justify-between items-center px-8 py-4 bg-gray-50">
              {[1, 2, 3, 4].map((s) => (
                <div key={s} className="flex items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
                      s < step
                        ? 'bg-green-600 text-white'
                        : s === step
                        ? 'bg-green-600 text-white ring-4 ring-green-200'
                        : 'bg-gray-300 text-gray-600'
                    }`}
                  >
                    {s < step ? <Check className="h-5 w-5" /> : s}
                  </div>
                  {s < 4 && (
                    <div
                      className={`w-16 h-1 mx-2 ${
                        s < step ? 'bg-green-600' : 'bg-gray-300'
                      }`}
                    ></div>
                  )}
                </div>
              ))}
            </div>

            <div className="p-8">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Sélectionnez le type de projet
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <button
                        onClick={() => setProjectType('on-grid')}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          projectType === 'on-grid'
                            ? 'border-green-600 bg-green-50'
                            : 'border-gray-200 hover:border-green-300'
                        }`}
                      >
                        <Zap
                          className={`h-12 w-12 mx-auto mb-4 ${
                            projectType === 'on-grid' ? 'text-green-600' : 'text-gray-400'
                          }`}
                        />
                        <h3 className="text-lg font-bold text-gray-900 mb-2">On-grid</h3>
                        <p className="text-sm text-gray-600">
                          Système connecté au réseau électrique
                        </p>
                      </button>

                      <button
                        onClick={() => setProjectType('off-grid')}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          projectType === 'off-grid'
                            ? 'border-yellow-600 bg-yellow-50'
                            : 'border-gray-200 hover:border-yellow-300'
                        }`}
                      >
                        <Battery
                          className={`h-12 w-12 mx-auto mb-4 ${
                            projectType === 'off-grid' ? 'text-yellow-600' : 'text-gray-400'
                          }`}
                        />
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Off-grid</h3>
                        <p className="text-sm text-gray-600">
                          Système autonome avec batteries
                        </p>
                      </button>

                      <button
                        onClick={() => setProjectType('pompage')}
                        className={`p-6 rounded-xl border-2 transition-all ${
                          projectType === 'pompage'
                            ? 'border-blue-600 bg-blue-50'
                            : 'border-gray-200 hover:border-blue-300'
                        }`}
                      >
                        <Droplets
                          className={`h-12 w-12 mx-auto mb-4 ${
                            projectType === 'pompage' ? 'text-blue-600' : 'text-gray-400'
                          }`}
                        />
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Pompage</h3>
                        <p className="text-sm text-gray-600">
                          Système de pompage solaire
                        </p>
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Informations générales
                    </h2>
                    <div className="space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom du projet *
                        </label>
                        <input
                          type="text"
                          required
                          value={projectData.generalInfo.projectName}
                          onChange={(e) =>
                            setProjectData({
                              ...projectData,
                              generalInfo: {
                                ...projectData.generalInfo,
                                projectName: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Ex: Installation solaire Casablanca"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Localisation *
                        </label>
                        <input
                          type="text"
                          required
                          value={projectData.generalInfo.location}
                          onChange={(e) =>
                            setProjectData({
                              ...projectData,
                              generalInfo: {
                                ...projectData.generalInfo,
                                location: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Ex: Casablanca, Maroc"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Nom du client
                        </label>
                        <input
                          type="text"
                          value={projectData.generalInfo.clientName}
                          onChange={(e) =>
                            setProjectData({
                              ...projectData,
                              generalInfo: {
                                ...projectData.generalInfo,
                                clientName: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                          placeholder="Ex: Société ABC"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Date *
                        </label>
                        <input
                          type="date"
                          required
                          value={projectData.generalInfo.date}
                          onChange={(e) =>
                            setProjectData({
                              ...projectData,
                              generalInfo: {
                                ...projectData.generalInfo,
                                date: e.target.value,
                              },
                            })
                          }
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Données techniques
                    </h2>
                    <div className="space-y-6">
                      {projectType === 'pompage' ? (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Débit de la pompe (m³/h) *
                            </label>
                            <input
                              type="number"
                              required
                              value={projectData.technicalData.pumpFlow}
                              onChange={(e) =>
                                setProjectData({
                                  ...projectData,
                                  technicalData: {
                                    ...projectData.technicalData,
                                    pumpFlow: parseFloat(e.target.value),
                                  },
                                })
                              }
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Ex: 10"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Hauteur manométrique totale (m) *
                            </label>
                            <input
                              type="number"
                              required
                              value={projectData.technicalData.pumpHead}
                              onChange={(e) =>
                                setProjectData({
                                  ...projectData,
                                  technicalData: {
                                    ...projectData.technicalData,
                                    pumpHead: parseFloat(e.target.value),
                                  },
                                })
                              }
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Ex: 50"
                            />
                          </div>
                        </>
                      ) : (
                        <>
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Puissance installée (kWc) *
                            </label>
                            <input
                              type="number"
                              required
                              value={projectData.technicalData.power}
                              onChange={(e) =>
                                setProjectData({
                                  ...projectData,
                                  technicalData: {
                                    ...projectData.technicalData,
                                    power: parseFloat(e.target.value),
                                  },
                                })
                              }
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Ex: 5"
                            />
                          </div>

                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                              Consommation journalière (kWh/jour) *
                            </label>
                            <input
                              type="number"
                              required
                              value={projectData.technicalData.consumption}
                              onChange={(e) =>
                                setProjectData({
                                  ...projectData,
                                  technicalData: {
                                    ...projectData.technicalData,
                                    consumption: parseFloat(e.target.value),
                                  },
                                })
                              }
                              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                              placeholder="Ex: 20"
                            />
                          </div>

                          {projectType === 'off-grid' && (
                            <>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Jours d'autonomie
                                </label>
                                <input
                                  type="number"
                                  value={projectData.technicalData.autonomyDays}
                                  onChange={(e) =>
                                    setProjectData({
                                      ...projectData,
                                      technicalData: {
                                        ...projectData.technicalData,
                                        autonomyDays: parseFloat(e.target.value),
                                      },
                                    })
                                  }
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                  placeholder="Ex: 2"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                  Tension du système (V)
                                </label>
                                <select
                                  value={projectData.technicalData.voltage}
                                  onChange={(e) =>
                                    setProjectData({
                                      ...projectData,
                                      technicalData: {
                                        ...projectData.technicalData,
                                        voltage: parseFloat(e.target.value),
                                      },
                                    })
                                  }
                                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                                >
                                  <option value={12}>12V</option>
                                  <option value={24}>24V</option>
                                  <option value={48}>48V</option>
                                  <option value={220}>220V</option>
                                </select>
                              </div>
                            </>
                          )}
                        </>
                      )}
                    </div>
                  </motion.div>
                )}

                {step === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                      Récapitulatif
                    </h2>
                    <div className="bg-gray-50 rounded-xl p-6 space-y-4">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          Informations générales
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-sm text-gray-600">Type de projet</p>
                            <p className="font-semibold text-gray-900">{projectType}</p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Nom du projet</p>
                            <p className="font-semibold text-gray-900">
                              {projectData.generalInfo.projectName}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Localisation</p>
                            <p className="font-semibold text-gray-900">
                              {projectData.generalInfo.location}
                            </p>
                          </div>
                          <div>
                            <p className="text-sm text-gray-600">Date</p>
                            <p className="font-semibold text-gray-900">
                              {new Date(projectData.generalInfo.date).toLocaleDateString('fr-FR')}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="border-t pt-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          Données techniques
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                          {projectType === 'pompage' ? (
                            <>
                              <div>
                                <p className="text-sm text-gray-600">Débit de la pompe</p>
                                <p className="font-semibold text-gray-900">
                                  {projectData.technicalData.pumpFlow} m³/h
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Hauteur manométrique</p>
                                <p className="font-semibold text-gray-900">
                                  {projectData.technicalData.pumpHead} m
                                </p>
                              </div>
                            </>
                          ) : (
                            <>
                              <div>
                                <p className="text-sm text-gray-600">Puissance installée</p>
                                <p className="font-semibold text-gray-900">
                                  {projectData.technicalData.power} kWc
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-gray-600">Consommation journalière</p>
                                <p className="font-semibold text-gray-900">
                                  {projectData.technicalData.consumption} kWh/jour
                                </p>
                              </div>
                              {projectType === 'off-grid' && (
                                <>
                                  <div>
                                    <p className="text-sm text-gray-600">Jours d'autonomie</p>
                                    <p className="font-semibold text-gray-900">
                                      {projectData.technicalData.autonomyDays} jours
                                    </p>
                                  </div>
                                  <div>
                                    <p className="text-sm text-gray-600">Tension du système</p>
                                    <p className="font-semibold text-gray-900">
                                      {projectData.technicalData.voltage}V
                                    </p>
                                  </div>
                                </>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="flex justify-between items-center px-8 py-6 bg-gray-50 border-t">
              <button
                onClick={handlePrevious}
                disabled={step === 1}
                className="flex items-center px-6 py-3 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ArrowLeft className="h-5 w-5 mr-2" />
                Précédent
              </button>

              {step < 4 ? (
                <button
                  onClick={handleNext}
                  disabled={!isStepValid()}
                  className="flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Suivant
                  <ArrowRight className="h-5 w-5 ml-2" />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  className="flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all"
                >
                  <Check className="h-5 w-5 mr-2" />
                  Générer le calcul
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
