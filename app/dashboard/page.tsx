'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, FileText, Calendar, MapPin, Trash2, Eye, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '@/contexts/AuthContext';
import { useProjects } from '@/contexts/ProjectContext';
import { Project } from '@/types';

export default function DashboardPage() {
  const router = useRouter();
  const { user, isLoading: authLoading } = useAuth();
  const { projects, deleteProject } = useProjects();
  const [filter, setFilter] = useState<'all' | 'on-grid' | 'off-grid' | 'pompage'>('all');
  const [searchTerm, setSearchTerm] = useState('');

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

  const filteredProjects = projects.filter((project) => {
    const matchesFilter = filter === 'all' || project.type === filter;
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleDelete = (id: string) => {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce projet?')) {
      deleteProject(id);
    }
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
            <div>
              <h1 className="text-4xl font-bold text-gray-900">Dashboard</h1>
              <p className="text-gray-600 mt-2">Bienvenue, {user.name}!</p>
            </div>
            <Link
              href="/calculator"
              className="inline-flex items-center bg-green-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Plus className="h-5 w-5 mr-2" />
              Nouvelle note de calcul
            </Link>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total Projets</p>
                    <p className="text-3xl font-bold text-green-600">{projects.length}</p>
                  </div>
                  <FileText className="h-12 w-12 text-green-600 opacity-50" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">On-grid</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {projects.filter(p => p.type === 'on-grid').length}
                    </p>
                  </div>
                  <FileText className="h-12 w-12 text-blue-600 opacity-50" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Off-grid</p>
                    <p className="text-3xl font-bold text-yellow-600">
                      {projects.filter(p => p.type === 'off-grid').length}
                    </p>
                  </div>
                  <FileText className="h-12 w-12 text-yellow-600 opacity-50" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-6 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Pompage</p>
                    <p className="text-3xl font-bold text-purple-600">
                      {projects.filter(p => p.type === 'pompage').length}
                    </p>
                  </div>
                  <FileText className="h-12 w-12 text-purple-600 opacity-50" />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6 gap-4">
              <h2 className="text-2xl font-bold text-gray-900">Mes Projets</h2>
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Rechercher..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      filter === 'all'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Tous
                  </button>
                  <button
                    onClick={() => setFilter('on-grid')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      filter === 'on-grid'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    On-grid
                  </button>
                  <button
                    onClick={() => setFilter('off-grid')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      filter === 'off-grid'
                        ? 'bg-yellow-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Off-grid
                  </button>
                  <button
                    onClick={() => setFilter('pompage')}
                    className={`px-4 py-2 rounded-lg font-medium transition-all ${
                      filter === 'pompage'
                        ? 'bg-purple-600 text-white'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    Pompage
                  </button>
                </div>
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600 text-lg mb-4">
                  {projects.length === 0
                    ? 'Aucun projet pour le moment'
                    : 'Aucun projet ne correspond à vos critères'}
                </p>
                <Link
                  href="/calculator"
                  className="inline-flex items-center text-green-600 font-semibold hover:text-green-700"
                >
                  <Plus className="h-5 w-5 mr-2" />
                  Créer votre premier projet
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-all"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-gray-900 mb-2">{project.name}</h3>
                        <div className="flex items-center text-sm text-gray-600 mb-2">
                          <MapPin className="h-4 w-4 mr-1" />
                          {project.location}
                        </div>
                        <div className="flex items-center text-sm text-gray-600">
                          <Calendar className="h-4 w-4 mr-1" />
                          {new Date(project.createdAt).toLocaleDateString('fr-FR')}
                        </div>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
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

                    <div className="flex gap-2 mt-4">
                      <Link
                        href={`/results/${project.id}`}
                        className="flex-1 flex items-center justify-center bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-all"
                      >
                        <Eye className="h-4 w-4 mr-2" />
                        Voir
                      </Link>
                      <button
                        onClick={() => handleDelete(project.id)}
                        className="flex items-center justify-center bg-red-100 text-red-600 px-4 py-2 rounded-lg hover:bg-red-200 transition-all"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
