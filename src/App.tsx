/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  FilePlus2, 
  Files, 
  LayoutTemplate, 
  Bot, 
  Settings, 
  Search, 
  Bell, 
  HelpCircle, 
  Plus, 
  MoreHorizontal, 
  FileText, 
  BarChart3, 
  Sparkles, 
  ArrowRight,
  CheckCircle2,
  Clock,
  MessageSquare,
  Share2,
  Download,
  Save,
  Bold,
  Italic,
  List,
  AlignLeft,
  ChevronRight,
  Trash2,
  User,
  Globe,
  Database,
  Palette,
  CreditCard,
  Image as ImageIcon,
  Upload
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

type Screen = 'dashboard' | 'editor' | 'templates' | 'settings';

// --- Components ---

const Sidebar = ({ activeScreen, setScreen }: { activeScreen: Screen, setScreen: (s: Screen) => void }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Tableau de bord', icon: LayoutDashboard },
    { id: 'editor', label: 'Nouveau document', icon: FilePlus2 },
    { id: 'documents', label: 'Mes documents', icon: Files },
    { id: 'templates', label: 'Modèles', icon: LayoutTemplate },
    { id: 'assistant', label: 'Assistant IA', icon: Bot },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  return (
    <div className="w-64 h-screen bg-surface-container-low border-r border-outline-variant/10 flex flex-col p-6 fixed left-0 top-0">
      <div className="mb-10">
        <h1 className="text-xl font-bold text-primary tracking-tight">Editorial AI</h1>
        <p className="text-[10px] uppercase tracking-[0.2em] text-on-surface-variant font-semibold mt-1">ESPACE PRO</p>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setScreen(item.id as Screen)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive 
                  ? 'bg-surface-container-lowest text-primary shadow-ambient font-medium' 
                  : 'text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-primary' : 'text-on-surface-variant'} />
              <span className="text-sm">{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto pt-6">
        <button className="w-full py-4 px-4 ai-gradient text-white rounded-xl text-sm font-medium shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
          Passer à l'offre Entreprise
        </button>
        
        <div className="mt-6 flex items-center gap-3 px-2">
          <img 
            src="https://picsum.photos/seed/avatar/100/100" 
            alt="User" 
            className="w-10 h-10 rounded-full border-2 border-surface-container-lowest shadow-sm"
            referrerPolicy="no-referrer"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Eric Moukouri</p>
            <p className="text-[10px] text-on-surface-variant truncate">eric@editorial.ai</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Header = ({ title }: { title: string }) => (
  <header className="h-20 flex items-center justify-between px-8 bg-surface/50 backdrop-blur-md sticky top-0 z-10">
    <div className="flex items-center gap-6 flex-1">
      <div className="relative w-full max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant" size={18} />
        <input 
          type="text" 
          placeholder="Rechercher dans l'espace..." 
          className="w-full bg-surface-container-low border-none rounded-xl py-2.5 pl-10 pr-4 text-sm focus:ring-2 focus:ring-primary/20 transition-all"
        />
      </div>
      <nav className="flex items-center gap-8 text-sm font-medium text-on-surface-variant">
        <button className="text-primary border-b-2 border-primary pb-1">Documents</button>
        <button className="hover:text-on-surface transition-colors">Analyses</button>
        <button className="hover:text-on-surface transition-colors">Historique</button>
      </nav>
    </div>
    
    <div className="flex items-center gap-4">
      <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors relative">
        <Bell size={20} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-surface"></span>
      </button>
      <button className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors">
        <HelpCircle size={20} />
      </button>
      <button className="ml-2 flex items-center gap-2 px-5 py-2.5 ai-gradient text-white rounded-xl text-sm font-medium shadow-lg shadow-primary/20 hover:opacity-90 transition-opacity">
        <Plus size={18} />
        Créer nouveau
      </button>
    </div>
  </header>
);

const Dashboard = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 space-y-10"
    >
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-ambient relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-[11px] font-bold text-primary tracking-[0.2em] uppercase mb-4">Aperçu de l'espace de travail</p>
            <h2 className="text-4xl font-bold text-on-surface leading-tight mb-6">
              Bonjour, Evodie. <br />
              Prêt à créer votre prochain <br />
              chef-d'œuvre ?
            </h2>
            <p className="text-on-surface-variant max-w-md leading-relaxed mb-8">
              Votre copilote IA a analysé 12 nouvelles sources pour le document "Stratégie Trimestrielle". Cliquez pour commencer la rédaction.
            </p>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-2 px-8 py-4 ai-gradient text-white rounded-2xl font-semibold shadow-xl shadow-primary/20 hover:scale-[1.02] transition-transform">
                <Sparkles size={20} />
                Démarrer le brouillon IA
              </button>
              <button className="px-8 py-4 bg-surface-container-high text-on-surface font-semibold rounded-2xl hover:bg-surface-container-high/80 transition-colors">
                Voir les sources
              </button>
            </div>
          </div>
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gradient-to-l from-primary/5 to-transparent"></div>
        </div>

        <div className="space-y-6">
          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-ambient">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Utilisation de l'IA</p>
              <div className="p-2 bg-primary/5 text-primary rounded-lg">
                <BarChart3 size={20} />
              </div>
            </div>
            <div className="flex items-end gap-2 mb-4">
              <span className="text-4xl font-bold">84%</span>
            </div>
            <div className="w-full h-2 bg-surface-container-low rounded-full overflow-hidden mb-2">
              <div className="h-full bg-primary w-[84%] rounded-full"></div>
            </div>
            <p className="text-[11px] text-on-surface-variant">1 240 / 1 500 jetons utilisés ce mois-ci</p>
          </div>

          <div className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-ambient">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Projets Actifs</p>
              <div className="p-2 bg-surface-container-high text-on-surface-variant rounded-lg">
                <Files size={20} />
              </div>
            </div>
            <div className="text-4xl font-bold mb-4">24</div>
            <div className="flex -space-x-2">
              {[1, 2, 3].map(i => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/user${i}/40/40`} 
                  className="w-8 h-8 rounded-full border-2 border-surface-container-lowest"
                  alt="User"
                  referrerPolicy="no-referrer"
                />
              ))}
              <div className="w-8 h-8 rounded-full bg-surface-container-high border-2 border-surface-container-lowest flex items-center justify-center text-[10px] font-bold text-on-surface-variant">
                +5
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Documents */}
      <section>
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-xl font-bold">Documents Récents</h3>
          <button className="text-sm font-semibold text-primary hover:underline flex items-center gap-1">
            Voir tous les documents <ChevronRight size={16} />
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[
            { title: 'Roadmap Produit 2024.docx', status: 'Brouillon', time: 'il y a 2 heures', words: '14,2k mots', score: 98, comments: 42, icon: FileText, color: 'bg-blue-50 text-blue-600' },
            { title: 'Analyse de Marché T3.pdf', status: 'Finalisé', time: 'hier', words: '8,5k mots', score: 84, comments: 12, icon: BarChart3, color: 'bg-orange-50 text-orange-600' }
          ].map((doc, i) => (
            <div key={i} className="bg-surface-container-lowest p-8 rounded-[2rem] shadow-ambient hover:scale-[1.01] transition-transform cursor-pointer group">
              <div className="flex items-start justify-between mb-6">
                <div className={`p-4 rounded-2xl ${doc.color}`}>
                  <doc.icon size={24} />
                </div>
                <span className="px-3 py-1 bg-surface-container-low text-[10px] font-bold rounded-full text-on-surface-variant uppercase tracking-wider">{doc.status}</span>
              </div>
              <h4 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">{doc.title}</h4>
              <p className="text-sm text-on-surface-variant mb-6">Modifié {doc.time} • {doc.words}</p>
              <div className="flex items-center gap-6 pt-6 border-t border-outline-variant/10">
                <div className="flex items-center gap-2 text-primary">
                  <Sparkles size={16} />
                  <span className="text-xs font-bold uppercase tracking-wider">Score IA: {doc.score}</span>
                </div>
                <div className="flex items-center gap-2 text-on-surface-variant">
                  <MessageSquare size={16} />
                  <span className="text-xs font-medium">{doc.comments} Commentaires</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Copilot Analysis */}
      <section className="bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-ambient border-l-4 border-primary">
        <div className="flex items-start gap-6">
          <div className="p-4 bg-primary/5 text-primary rounded-2xl">
            <Bot size={32} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold">Analyses du Copilote</h3>
              <span className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-full uppercase tracking-widest">Temps Réel</span>
            </div>
            <p className="text-on-surface-variant leading-relaxed mb-8 max-w-2xl">
              D'après vos habitudes de travail actuelles, je vous suggère de revoir les "Spécifications Techniques" du Projet Apollo. Il existe un écart de 15 % dans les mesures de performance mentionnées entre les différents chapitres.
            </p>
            <div className="flex items-center gap-6">
              <button className="text-sm font-bold text-primary hover:underline">Revoir les écarts</button>
              <button className="text-sm font-bold text-on-surface-variant hover:text-on-surface">Ignorer</button>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

const Editor = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="flex h-[calc(100vh-80px)]"
    >
      {/* Left Panel: AI Input */}
      <div className="w-[400px] border-r border-outline-variant/10 p-8 flex flex-col gap-8 overflow-y-auto bg-surface/30">
        <div>
          <h2 className="text-2xl font-bold mb-2">Copilote IA</h2>
          <p className="text-sm text-on-surface-variant">Créons quelque chose d'exceptionnel. Décrivez l'intention de votre document ci-dessous.</p>
        </div>

        <div className="relative">
          <textarea 
            placeholder="Décrivez le document souhaité... ex: Une facture formelle pour un projet de branding incluant un acompte de 20%."
            className="w-full h-40 bg-surface-container-lowest border-none rounded-2xl p-6 text-sm shadow-ambient resize-none focus:ring-2 focus:ring-primary/20"
          />
          <button className="absolute bottom-4 right-4 p-3 ai-gradient text-white rounded-xl shadow-lg shadow-primary/20 hover:scale-110 transition-transform">
            <Sparkles size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Modèles Rapides</p>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Facture', icon: CreditCard },
              { label: 'Devis', icon: FileText },
              { label: 'Contrat', icon: CheckCircle2 },
              { label: 'Note', icon: AlignLeft }
            ].map((item, i) => (
              <button key={i} className="flex items-center gap-2 p-3 bg-surface-container-lowest rounded-xl text-xs font-medium hover:bg-surface-container-high transition-colors shadow-sm">
                <item.icon size={16} className="text-on-surface-variant" />
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient space-y-4">
          <div className="flex items-center gap-2 text-primary">
            <div className="flex gap-1">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce"></span>
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-75"></span>
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce delay-150"></span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest">Réflexion du Copilote</span>
          </div>
          <div className="space-y-2">
            <div className="h-2 bg-surface-container-low rounded-full w-full"></div>
            <div className="h-2 bg-surface-container-low rounded-full w-3/4"></div>
            <div className="h-2 bg-surface-container-low rounded-full w-5/6"></div>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-6 rounded-2xl shadow-ambient border-l-4 border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <h4 className="text-sm font-bold">Suggestion Éditoriale</h4>
            <Bot size={18} className="text-primary/40" />
          </div>
          <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
            Sur la base de vos factures précédentes, je recommande d'ajouter une section "Conditions Générales" concernant les pénalités de retard. Souhaitez-vous que je la rédige ?
          </p>
          <div className="flex items-center gap-4">
            <button className="text-[10px] font-bold text-primary uppercase tracking-widest hover:underline">Appliquer</button>
            <button className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest hover:text-on-surface">Ignorer</button>
          </div>
        </div>
      </div>

      {/* Right Panel: Editor View */}
      <div className="flex-1 flex flex-col bg-surface-container-low/50">
        <div className="h-16 border-b border-outline-variant/10 flex items-center justify-between px-8 bg-surface-container-lowest">
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors"><Bold size={18} /></button>
            <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors"><Italic size={18} /></button>
            <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors"><List size={18} /></button>
            <div className="w-px h-6 bg-outline-variant/20 mx-2"></div>
            <button className="p-2 hover:bg-surface-container-low rounded-lg transition-colors"><AlignLeft size={18} /></button>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-xl text-xs font-bold hover:bg-primary/10 transition-colors">
              <Sparkles size={14} />
              Générer avec l'IA
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-surface-container-high text-on-surface rounded-xl text-xs font-bold hover:bg-surface-container-high/80 transition-colors">
              <Save size={14} />
              Enregistrer
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-on-surface text-surface rounded-xl text-xs font-bold hover:opacity-90 transition-opacity">
              <Download size={14} />
              Exporter en PDF
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-12 flex justify-center">
          <div className="w-full max-w-4xl bg-surface-container-lowest shadow-2xl rounded-sm p-20 min-h-[1100px] relative">
            <div className="absolute top-10 right-10 text-right">
              <h3 className="text-3xl font-bold mb-1">Facture de Service : Brar</h3>
              <div className="flex flex-col text-sm text-on-surface-variant">
                <span>Facture n°8821</span>
                <span>Émise le : 24 octobre 2023</span>
              </div>
            </div>

            <div className="mt-20 space-y-10">
              <div className="grid grid-cols-2 gap-20">
                <div>
                  <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase mb-2">Client : Studio Nexus</p>
                  <p className="text-sm text-on-surface-variant">122 Creative Lane, Austin TX</p>
                </div>
              </div>

              <div className="space-y-6 text-on-surface-variant leading-relaxed">
                <p>
                  Ce document détaille les services professionnels fournis pour le projet <span className="font-bold text-on-surface">"Nexus Rebrand"</span> au cours du cycle T3. Le périmètre comprenait le développement complet de l'identité visuelle, les systèmes typographiques, et une page de destination marketing entièrement responsive.
                </p>
                <div className="relative inline-block">
                  <p>
                    Tous les livrables ont été approuvés en date du 20 octobre. Le tableau suivant résume la répartition des heures et les livrables spécifiques conformément au contrat de prestation de services signé le 15 juillet.
                  </p>
                  <div className="absolute -right-4 top-0 translate-x-full bg-primary text-white text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-2 whitespace-nowrap">
                    <Sparkles size={12} />
                    L'IA génère...
                  </div>
                </div>
              </div>

              <table className="w-full mt-10">
                <thead>
                  <tr className="border-b border-outline-variant/20 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                    <th className="text-left py-4">Description du service</th>
                    <th className="text-center py-4">Quantité</th>
                    <th className="text-right py-4">Tarif</th>
                    <th className="text-right py-4">Total</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  <tr className="border-b border-outline-variant/10">
                    <td className="py-6 pr-10">
                      <p className="font-bold text-on-surface mb-1">Atelier de Stratégie de Marque</p>
                      <p className="text-xs text-on-surface-variant">Session de découverte et feuille de route de 4 heures</p>
                    </td>
                    <td className="text-center py-6">1</td>
                    <td className="text-right py-6">1 200,00 $</td>
                    <td className="text-right py-6 font-bold">1 200,00 $</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const Templates = () => {
  const categories = ['Tous les modèles', 'Propositions commerciales', 'Documents financiers', 'Cadres juridiques', 'Briefs créatifs'];
  const complexity = ['Standard', 'Entreprise', 'IA Personnalisée'];
  
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="p-8 space-y-10"
    >
      <div className="max-w-4xl">
        <h2 className="text-4xl font-bold mb-4">Galerie de Modèles</h2>
        <p className="text-on-surface-variant text-lg">Optimisez votre flux de travail éditorial avec des cadres assistés par IA pour chaque type de document professionnel.</p>
      </div>

      <div className="flex gap-12">
        <div className="w-64 space-y-10 shrink-0">
          <div className="space-y-4">
            <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Catégories</p>
            <div className="flex flex-col gap-1">
              {categories.map((cat, i) => (
                <button key={i} className={`text-left px-4 py-2.5 rounded-lg text-sm transition-colors ${i === 0 ? 'bg-surface-container-high font-bold text-on-surface' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-[10px] font-bold text-primary tracking-[0.2em] uppercase">Complexité</p>
            <div className="flex flex-col gap-1">
              {complexity.map((comp, i) => (
                <button key={i} className="text-left px-4 py-2.5 rounded-lg text-sm text-on-surface-variant hover:bg-surface-container-low transition-colors">
                  {comp}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
          {[
            { title: 'Facture Universelle', tag: 'FINOPS', color: 'bg-blue-500/10 text-blue-600', desc: 'Facturation automatisée avec conformité fiscale et catégorisation par IA.' },
            { title: 'Devis de Service', tag: 'VENTES', color: 'bg-purple-500/10 text-purple-600', desc: 'Tableaux de prix dynamiques et zones de signature numérique intégrées.' },
            { title: 'Offre de Service', tag: 'CROISSANCE', color: 'bg-indigo-500/10 text-indigo-600', desc: 'Structure persuasive pour les présentations de services en agence ou freelance.' },
            { title: 'Contrat Standard', tag: 'JURIDIQUE', color: 'bg-emerald-500/10 text-emerald-600', desc: 'Clauses complètes avec marqueurs d\'évaluation des risques par IA.' }
          ].map((item, i) => (
            <div key={i} className="bg-surface-container-lowest rounded-[2rem] shadow-ambient overflow-hidden group cursor-pointer hover:scale-[1.02] transition-transform">
              <div className="h-64 bg-surface-container-low p-6 flex items-center justify-center">
                <div className="w-40 h-52 bg-white shadow-lg rounded-sm p-4 space-y-2 group-hover:rotate-2 transition-transform">
                  <div className="h-2 bg-surface-container-low rounded-full w-full"></div>
                  <div className="h-2 bg-surface-container-low rounded-full w-3/4"></div>
                  <div className="h-10 bg-surface-container-low rounded-lg w-full mt-4"></div>
                  <div className="space-y-1 pt-4">
                    <div className="h-1 bg-surface-container-low rounded-full w-full"></div>
                    <div className="h-1 bg-surface-container-low rounded-full w-full"></div>
                    <div className="h-1 bg-surface-container-low rounded-full w-1/2"></div>
                  </div>
                </div>
              </div>
              <div className="p-8">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-bold text-lg">{item.title}</h4>
                  <span className={`px-2 py-0.5 rounded text-[8px] font-black tracking-widest ${item.color}`}>{item.tag}</span>
                </div>
                <p className="text-xs text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface-container-lowest p-12 rounded-[3rem] shadow-ambient flex items-center justify-between gap-12">
        <div className="flex items-center gap-8">
          <div className="p-6 bg-primary/5 text-primary rounded-[2rem]">
            <Sparkles size={40} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-2">Vous ne trouvez pas ce dont vous avez besoin ?</h3>
            <p className="text-on-surface-variant max-w-xl">Notre Copilote IA peut générer une architecture de document personnalisée selon vos besoins spécifiques. Décrivez simplement votre intention, et nous construirons le cadre.</p>
          </div>
        </div>
        <button className="px-10 py-5 ai-gradient text-white rounded-[1.5rem] font-bold shadow-xl shadow-primary/20 hover:scale-105 transition-transform whitespace-nowrap">
          Générer un modèle personnalisé
        </button>
      </div>
    </motion.div>
  );
};

const SettingsScreen = () => {
  const tabs = ['Détails du profil', 'Profil de l\'entreprise', 'Base de connaissances', 'Branding du document', 'Facturation et utilisation'];
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="p-8 space-y-12"
    >
      <div className="max-w-4xl">
        <h2 className="text-4xl font-bold mb-4">Paramètres</h2>
        <p className="text-on-surface-variant text-lg">Configurez votre espace de travail, l'identité de votre marque et l'intelligence documentaire.</p>
      </div>

      <div className="flex gap-16">
        <div className="w-64 shrink-0">
          <div className="flex flex-col gap-1">
            {tabs.map((tab, i) => (
              <button key={i} className={`text-left px-4 py-3 rounded-xl text-sm transition-colors ${i === 0 ? 'bg-surface-container-high font-bold text-on-surface' : 'text-on-surface-variant hover:bg-surface-container-low'}`}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 max-w-3xl space-y-16">
          {/* Personal Info */}
          <section className="space-y-8">
            <h3 className="text-xl font-bold">Informations personnelles</h3>
            <div className="bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-ambient space-y-8">
              <div className="flex items-center gap-8">
                <div className="relative group">
                  <img 
                    src="https://picsum.photos/seed/avatar/200/200" 
                    alt="Profile" 
                    className="w-24 h-24 rounded-[2rem] object-cover shadow-lg"
                    referrerPolicy="no-referrer"
                  />
                  <button className="absolute inset-0 bg-black/40 text-white opacity-0 group-hover:opacity-100 rounded-[2rem] flex items-center justify-center transition-opacity">
                    <Upload size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-6 flex-1">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Prénom</label>
                    <input type="text" defaultValue="Alex" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Nom</label>
                    <input type="text" defaultValue="Sterling" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm" />
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Adresse E-mail</label>
                <input type="email" defaultValue="alex@editorial.ai" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm" />
              </div>
              <div className="flex justify-end">
                <button className="px-8 py-3 ai-gradient text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20">Enregistrer les modifications</button>
              </div>
            </div>
          </section>

          {/* Company Profile */}
          <section className="space-y-8">
            <h3 className="text-xl font-bold">Profil de l'entreprise</h3>
            <div className="bg-surface-container-lowest p-10 rounded-[2.5rem] shadow-ambient space-y-8">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Nom de l'entreprise</label>
                  <input type="text" placeholder="ex. Editorial Intelligence Inc." className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Site Web</label>
                  <input type="text" placeholder="https://entreprise.com" className="w-full bg-surface-container-low border-none rounded-xl py-3 px-4 text-sm" />
                </div>
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-primary tracking-widest uppercase">Télécharger le logo de l'entreprise</label>
                <div className="border-2 border-dashed border-outline-variant/30 rounded-[2rem] p-12 flex flex-col items-center justify-center gap-4 bg-surface-container-low/30 hover:bg-surface-container-low/50 transition-colors cursor-pointer group">
                  <div className="p-4 bg-surface-container-lowest rounded-2xl shadow-sm group-hover:scale-110 transition-transform">
                    <Upload className="text-on-surface-variant" size={24} />
                  </div>
                  <div className="text-center">
                    <p className="text-sm font-bold mb-1">Glissez-déposez votre logo ici</p>
                    <p className="text-xs text-on-surface-variant">SVG, PNG ou JPG (max. 5 Mo). Recommandé : 512×512px</p>
                  </div>
                  <button className="text-sm font-bold text-primary hover:underline">Parcourir les fichiers</button>
                </div>
              </div>
              <div className="flex justify-end">
                <button className="px-8 py-3 bg-primary text-white rounded-xl text-sm font-bold shadow-lg shadow-primary/20">Mettre à jour l'espace de travail</button>
              </div>
            </div>
          </section>

          {/* Knowledge Base */}
          <section className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Base de connaissances</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary/5 text-primary rounded-xl text-xs font-bold hover:bg-primary/10 transition-colors">
                <Plus size={14} />
                AJOUTER DOCUMENT
              </button>
            </div>
            <div className="bg-surface-container-lowest rounded-[2.5rem] shadow-ambient overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="bg-surface-container-low/50 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
                    <th className="text-left px-10 py-4">Nom du document</th>
                    <th className="text-left px-10 py-4">Statut d'entraînement</th>
                    <th className="text-right px-10 py-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { name: 'Guide_Marque_2024.pdf', info: 'Mis à jour il y a 2 jours • 1.2 Mo', status: 'Synchronisé', statusColor: 'bg-emerald-500', icon: FileText },
                    { name: 'Ton_de_Voix_V2.docx', info: 'Mis à jour il y a 1 semaine • 840 ko', status: 'En cours', statusColor: 'bg-blue-500', icon: Files }
                  ].map((doc, i) => (
                    <tr key={i} className="border-b border-outline-variant/10 last:border-none">
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                            <doc.icon size={20} />
                          </div>
                          <div>
                            <p className="font-bold">{doc.name}</p>
                            <p className="text-xs text-on-surface-variant">{doc.info}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-10 py-6">
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${doc.statusColor}`}></span>
                          <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{doc.status}</span>
                        </div>
                      </td>
                      <td className="px-10 py-6 text-right">
                        <button className="p-2 text-on-surface-variant hover:text-red-500 hover:bg-red-50 rounded-lg transition-all">
                          <Trash2 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      <div className="flex justify-center pt-12">
        <button className="flex items-center gap-3 px-12 py-5 ai-gradient text-white rounded-[2rem] font-bold shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
          <Save size={24} />
          ENREGISTRER TOUS LES PARAMÈTRES
        </button>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [screen, setScreen] = useState<Screen>('dashboard');

  const renderScreen = () => {
    switch (screen) {
      case 'dashboard': return <Dashboard />;
      case 'editor': return <Editor />;
      case 'templates': return <Templates />;
      case 'settings': return <SettingsScreen />;
      default: return <Dashboard />;
    }
  };

  const getTitle = () => {
    switch (screen) {
      case 'dashboard': return 'Tableau de bord';
      case 'editor': return 'Copilote IA';
      case 'templates': return 'Galerie de Modèles';
      case 'settings': return 'Paramètres';
      default: return '';
    }
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface selection:bg-primary/10 selection:text-primary">
      <Sidebar activeScreen={screen} setScreen={setScreen} />
      
      <main className="ml-64 min-h-screen flex flex-col">
        <Header title={getTitle()} />
        
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {renderScreen()}
          </AnimatePresence>
        </div>

        <footer className="p-8 border-t border-outline-variant/10 flex items-center justify-between text-[11px] font-medium text-on-surface-variant">
          <div className="flex items-center gap-8">
            <span>EDITORIAL AI © 2026</span>
            <button className="hover:text-on-surface transition-colors">Politique de confidentialité</button>
            <button className="hover:text-on-surface transition-colors">Conditions d'utilisation</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
            <span>Statut du système : Optimal</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
