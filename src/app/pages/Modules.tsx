import { ArrowRight } from 'lucide-react';

export function Modules() {
  const modulesCompleted = [
    {
      code: "WEB-HTML",
      name: "HTML & CSS Fondamentaux",
      progress: 100,
      status: "Complété",
      statusColor: "bg-green-500/10 border-green-500/20 text-green-400",
      progressColor: "bg-green-500"
    },
    {
      code: "ALG-BASE",
      name: "Algorithmique de base",
      progress: 100,
      status: "Complété",
      statusColor: "bg-green-500/10 border-green-500/20 text-green-400",
      progressColor: "bg-green-500"
    }
  ];

  const modules = [
    {
      code: "IDV-ANGU",
      name: "Angular & interfaces",
      progress: 65,
      status: "En cours",
      statusColor: "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#60A5FA]",
      progressColor: "bg-[#3B82F6]"
    },
    {
      code: "ETN-NEURO",
      name: "Neuro-technologies",
      progress: 40,
      status: "En cours",
      statusColor: "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#60A5FA]",
      progressColor: "bg-[#3B82F6]"
    },
    {
      code: "PYT-ML",
      name: "Python & Machine Learning",
      progress: 88,
      status: "Complété",
      statusColor: "bg-green-500/10 border-green-500/20 text-green-400",
      progressColor: "bg-green-500"
    },
    {
      code: "DATA-ENG",
      name: "Data Engineering",
      progress: 22,
      status: "En cours",
      statusColor: "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#60A5FA]",
      progressColor: "bg-[#3B82F6]"
    },
    {
      code: "IDV-REACT",
      name: "React avancé",
      progress: 0,
      status: "À venir",
      statusColor: "bg-gray-500/10 border-gray-500/20 text-gray-400",
      progressColor: "bg-gray-500"
    },
    {
      code: "ETN-SECU",
      name: "Sécurité informatique",
      progress: 55,
      status: "En cours",
      statusColor: "bg-[#3B82F6]/10 border-[#3B82F6]/20 text-[#60A5FA]",
      progressColor: "bg-[#3B82F6]"
    }
  ];

  return (
    <div className="mx-auto max-w-[860px] px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      {/* Hero Section */}
      <div className="mb-8 sm:mb-12">
        <div className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">
          MES MODULES
        </div>
        <h1 className="text-white text-2xl sm:text-3xl md:text-[40px] font-bold mb-4 sm:mb-6">
          Modules
        </h1>
        <div className="flex gap-2 sm:gap-3 flex-wrap">
          <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#60A5FA] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
            8 modules actifs
          </div>
          <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#60A5FA] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
            4 en cours
          </div>
        </div>
      </div>

      {/* Grille de Modules */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {modules.map((module, index) => (
          <div
            key={index}
            className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg p-6 hover:border-[rgba(59,130,246,0.4)] transition-all group"
          >
            {/* En-tête */}
            <div className="flex items-start justify-between mb-4">
              <div className="text-gray-500 text-xs font-semibold tracking-wider uppercase">
                {module.code}
              </div>
              <div className={`px-3 py-1 rounded-full text-xs border ${module.statusColor}`}>
                {module.status}
              </div>
            </div>

            {/* Titre */}
            <h3 className="text-white text-lg font-medium mb-6">
              {module.name}
            </h3>

            {/* Barre de progression */}
            <div className="mb-4">
              <div className="flex justify-between items-center mb-2">
                <div className="text-gray-400 text-sm">Progression</div>
                <div className="text-white text-sm font-medium">{module.progress}%</div>
              </div>
              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${module.progressColor}`}
                  style={{ width: `${module.progress}%` }}
                ></div>
              </div>
            </div>

            {/* Lien */}
            <button className="text-[#3B82F6] text-sm flex items-center gap-2 hover:gap-3 transition-all group-hover:text-[#60A5FA]">
              Voir les activités
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent my-12"></div>

      {/* Section Modules Terminés */}
      <div>
        <h2 className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-6">
          MODULES TERMINÉS
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 opacity-70">
          {modulesCompleted.map((module, index) => (
            <div
              key={index}
              className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg p-6 hover:border-[rgba(59,130,246,0.4)] transition-all group"
            >
              {/* En-tête */}
              <div className="flex items-start justify-between mb-4">
                <div className="text-gray-500 text-xs font-semibold tracking-wider uppercase">
                  {module.code}
                </div>
                <div className={`px-3 py-1 rounded-full text-xs border ${module.statusColor}`}>
                  {module.status}
                </div>
              </div>

              {/* Titre */}
              <h3 className="text-white text-lg font-medium mb-6">
                {module.name}
              </h3>

              {/* Barre de progression */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <div className="text-gray-400 text-sm">Progression</div>
                  <div className="text-white text-sm font-medium">{module.progress}%</div>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${module.progressColor}`}
                    style={{ width: `${module.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Lien */}
              <button className="text-[#3B82F6] text-sm flex items-center gap-2 hover:gap-3 transition-all group-hover:text-[#60A5FA]">
                Voir les activités
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
