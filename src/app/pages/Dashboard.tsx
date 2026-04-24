import { FileText, Send, Inbox, Users } from 'lucide-react';

export function Dashboard() {
  const activities = [
    {
      module: "MATHÉMATIQUES",
      name: "Rendu projet final - Analyse numérique",
      date: "Aujourd'hui 23h59",
      color: "bg-red-500",
      urgent: true,
      status: "urgent",
    },
    {
      module: "DÉVELOPPEMENT WEB",
      name: "TP React - Composants avancés",
      date: "Demain 18h00",
      color: "bg-red-500",
      urgent: true,
      status: "urgent",
    },
    {
      module: "ARCHITECTURE",
      name: "Présentation microservices",
      date: "Mer 23 avril",
      color: "bg-orange-500",
      urgent: false,
      status: "en-cours",
    },
  ];

  const modules = [
    {
      name: "Mathématiques",
      progress: 85,
      color: "bg-green-500",
      status: "completed",
    },
    {
      name: "Développement Web",
      progress: 72,
      color: "bg-[#3B82F6]",
      status: "en-cours",
    },
    {
      name: "Architecture",
      progress: 60,
      color: "bg-purple-500",
      status: "en-cours",
    },
    {
      name: "Sécurité",
      progress: 45,
      color: "bg-orange-500",
      status: "en-cours",
    },
  ];

  const alternance = [
    { name: "Dépôt de CV", count: "3 déposés", color: "bg-[#3B82F6]", badgeColor: "bg-[#3B82F6]/15 text-[#60A5FA]", icon: FileText },
    { name: "Candidatures", count: "7 envoyées", color: "bg-green-500", badgeColor: "bg-green-500/15 text-green-400", icon: Send },
    { name: "Réponses", count: "2 reçues", color: "bg-orange-500", badgeColor: "bg-orange-500/15 text-orange-400", icon: Inbox },
    { name: "Entretiens", count: "1 planifié", color: "bg-purple-500", badgeColor: "bg-purple-500/15 text-purple-400", icon: Users },
  ];

  const days = [
    { label: "Lun", number: 20, month: "Avr", hasEvent: true, hasApplication: true, isActive: false },
    { label: "Mar", number: 21, month: "Avr", hasEvent: true, hasApplication: false, isActive: false },
    { label: "Mer", number: 22, month: "Avr", hasEvent: true, hasApplication: true, isActive: false },
    { label: "Jeu", number: 23, month: "Avr", hasEvent: false, hasApplication: false, isActive: true }, // Aujourd'hui
    { label: "Ven", number: 24, month: "Avr", hasEvent: true, hasApplication: false, isActive: false },
    { label: "Sam", number: 25, month: "Avr", hasEvent: false, hasApplication: false, isActive: false },
    { label: "Dim", number: 26, month: "Avr", hasEvent: false, hasApplication: false, isActive: false },
    { label: "Lun", number: 27, month: "Avr", hasEvent: true, hasApplication: false, isActive: false },
    { label: "Mar", number: 28, month: "Avr", hasEvent: false, hasApplication: false, isActive: false },
    { label: "Mer", number: 29, month: "Avr", hasEvent: true, hasApplication: false, isActive: false },
    { label: "Jeu", number: 30, month: "Avr", hasEvent: false, hasApplication: false, isActive: false },
    { label: "Ven", number: 1, month: "Mai", hasEvent: true, hasApplication: false, isActive: false },
    { label: "Sam", number: 2, month: "Mai", hasEvent: false, hasApplication: false, isActive: false },
    { label: "Dim", number: 3, month: "Mai", hasEvent: false, hasApplication: false, isActive: false },
  ];

  return (
    <div className="mx-auto max-w-[860px] px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      {/* Hero Section */}
      <div className="mb-8 sm:mb-12">
        <div className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">
          TABLEAU DE BORD
        </div>
        <h1 className="text-white text-2xl sm:text-3xl md:text-[40px] font-bold mb-4 sm:mb-6">
          Vue d'ensemble
        </h1>
        <div className="flex gap-2 sm:gap-3 flex-wrap">
          <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
            2 deadlines aujourd'hui
          </div>
          <div className="bg-[#3B82F6]/10 border border-[#3B82F6]/20 text-[#60A5FA] px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium backdrop-blur-sm">
            3 activités en cours
          </div>
          <div className="bg-white/5 border border-white/10 text-gray-300 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm backdrop-blur-sm">
            Jeudi 23 avril 2026
          </div>
        </div>
      </div>

      {/* Section Activités */}
      <div className="mb-8 bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg overflow-hidden hover:border-[rgba(59,130,246,0.4)] transition-colors">
        {activities.map((activity, index) => (
          <div key={index}>
            <div className="relative pl-6 pr-6 py-4 hover:bg-white/5 transition-colors">
              {/* Barre verticale colorée */}
              <div
                className={`absolute left-0 top-0 bottom-0 w-[3px] ${activity.color}`}
              ></div>

              <div className="flex items-center justify-between">
                <div>
                  <div className="text-gray-500 text-[10px] font-semibold tracking-wider uppercase mb-1">
                    {activity.module}
                  </div>
                  <div className="text-white text-[15px]">
                    {activity.name}
                  </div>
                </div>
                <div className="bg-white/10 px-3 py-1 rounded text-gray-300 text-xs whitespace-nowrap">
                  {activity.date}
                </div>
              </div>
            </div>
            {index < activities.length - 1 && (
              <div className="border-b border-white/10"></div>
            )}
          </div>
        ))}
      </div>

      {/* Divider Dégradé */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent mb-8"></div>

      {/* Strip Jours - Horizontal Scrollable */}
      <div className="mb-8">
        <style>{`
          .calendar-strip::-webkit-scrollbar {
            display: none;
          }
        `}</style>
        <div
          className="calendar-strip flex flex-row flex-nowrap pb-4 mb-4 scroll-smooth snap-x snap-mandatory"
          style={{
            display: 'flex',
            flexDirection: 'row',
            flexWrap: 'nowrap',
            overflowX: 'auto',
            overflowY: 'hidden',
            gap: '8px',
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {days.map((day, index) => (
            <div
              key={index}
              className="snap-center"
              style={{
                flexShrink: 0,
                minWidth: '70px',
                width: '70px'
              }}
            >
              <div
                className={`h-[80px] rounded-lg flex flex-col items-center justify-between p-2 transition-all ${
                  day.isActive
                    ? "bg-[#3B82F6] text-white shadow-lg shadow-[#3B82F6]/20"
                    : "bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] text-gray-400 hover:border-[rgba(59,130,246,0.4)] hover:text-white"
                }`}
              >
                {/* Nom du jour */}
                <div className={`text-xs font-medium ${day.isActive ? 'text-white' : 'text-gray-400'}`}>
                  {day.label}
                </div>

                {/* Numéro du jour */}
                <div className={`text-2xl font-bold ${day.isActive ? 'text-white' : 'text-white'}`}>
                  {day.number}
                </div>

                {/* Points indicateurs */}
                <div className="flex gap-1 min-h-[6px]">
                  {day.hasEvent && (
                    <div className={`w-1.5 h-1.5 rounded-full ${day.isActive ? 'bg-white' : 'bg-[#3B82F6]'}`}></div>
                  )}
                  {day.hasApplication && (
                    <div className={`w-1.5 h-1.5 rounded-full ${day.isActive ? 'bg-green-300' : 'bg-green-500'}`}></div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Légende */}
        <div className="flex items-center justify-center gap-6 text-xs text-gray-400">
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-[#3B82F6]"></div>
            <span>Événement planning</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500"></div>
            <span>Candidature envoyée</span>
          </div>
        </div>
      </div>

      {/* Divider Dégradé */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent mb-8"></div>

      {/* Grille 2 Colonnes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {/* Modules */}
        <div>
          <h2 className="text-white font-semibold mb-4">
            Modules
          </h2>
          <div className="space-y-4">
            {modules.map((module, index) => (
              <div key={index}>
                <div className="flex justify-between items-center mb-2">
                  <div className="text-gray-300 text-sm">
                    {module.name}
                  </div>
                  <div className="text-gray-400 text-sm font-medium">
                    {module.progress}%
                  </div>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${module.color} rounded-full transition-all duration-300`}
                    style={{ width: `${module.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Alternance */}
        <div>
          <h2 className="text-white font-semibold mb-4">
            Alternance
          </h2>
          <div className="space-y-2 mb-4">
            {alternance.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className="w-full flex items-center justify-between hover:bg-[rgba(15,25,40,0.8)] p-2.5 rounded-lg transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-2 h-2 rounded-full ${item.color}`}
                    ></div>
                    <Icon className="w-4 h-4 text-gray-400 group-hover:text-[#60A5FA] transition-colors" />
                    <div className="text-gray-300 text-sm group-hover:text-white transition-colors">
                      {item.name}
                    </div>
                  </div>
                  <div className={`${item.badgeColor} text-xs font-medium px-2 py-1 rounded`}>
                    {item.count}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mini résumé */}
          <div className="text-xs text-gray-500 mt-4 pt-3 border-t border-white/10">
            <span className="text-gray-400">Dernière candidature :</span> Lun 20 avril — TechCorp (Dev Full-Stack)
          </div>
        </div>
      </div>
    </div>
  );
}