import { AlertCircle } from 'lucide-react';

export function Planning() {
  const hours = Array.from({ length: 13 }, (_, i) => i + 8); // 8h à 20h
  const days = ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven'];

  const eventsWeek1 = [
    {
      day: 0, // Lundi
      startHour: 14,
      duration: 1, // heures
      title: "Workshop ETN-NEURO",
      color: "bg-red-500",
      borderColor: "border-red-600",
      fullDate: "Lundi 20 avril, 14h00"
    },
    {
      day: 0, // Lundi
      startHour: 23,
      duration: 0.5,
      title: "Deadline CRM",
      color: "bg-red-600",
      borderColor: "border-red-700",
      isDeadline: true,
      fullDate: "Lundi 20 avril, 23h59"
    },
    {
      day: 4, // Vendredi
      startHour: 10,
      duration: 2,
      title: "IDV-ANGU cours",
      color: "bg-[#3B82F6]",
      borderColor: "border-blue-600",
      fullDate: "Vendredi 24 avril, 10h00"
    },
    {
      day: 4, // Vendredi
      startHour: 16,
      duration: 1,
      title: "UXtra inscriptions",
      color: "bg-orange-500",
      borderColor: "border-orange-600",
      fullDate: "Vendredi 24 avril, 16h00"
    }
  ];

  const eventsWeek2 = [
    {
      day: 1, // Mardi
      startHour: 9,
      duration: 2,
      title: "Cours IDV-ANGU",
      color: "bg-[#3B82F6]",
      borderColor: "border-blue-600",
      fullDate: "Mardi 29 avril, 9h00"
    },
    {
      day: 3, // Jeudi (1er mai)
      startHour: 10,
      duration: 4,
      title: "Jour férié",
      color: "bg-gray-500",
      borderColor: "border-gray-600",
      isHoliday: true,
      fullDate: "Jeudi 1er mai"
    }
  ];

  const modules = [
    { name: "IDV-ANGU", color: "bg-[#3B82F6]", active: true },
    { name: "ETN-NEURO", color: "bg-red-500", active: true },
    { name: "PYT-ML", color: "bg-green-500", active: false },
    { name: "DATA-ENG", color: "bg-purple-500", active: false },
    { name: "ETN-SECU", color: "bg-orange-500", active: true }
  ];

  const getEventStyle = (event: typeof events[0]) => {
    const topOffset = (event.startHour - 8) * 60; // 60px par heure
    const height = event.duration * 60;
    return {
      top: `${topOffset}px`,
      height: `${height}px`
    };
  };

  // Événements à venir (3 prochains)
  const upcomingEvents = [
    { title: "Workshop ETN-NEURO", date: "Lundi 20 avril, 14h00", color: "bg-red-500" },
    { title: "IDV-ANGU cours", date: "Vendredi 24 avril, 10h00", color: "bg-[#3B82F6]" },
    { title: "Cours IDV-ANGU", date: "Mardi 29 avril, 9h00", color: "bg-[#3B82F6]" }
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      {/* Hero Section */}
      <div className="mb-6 sm:mb-8">
        <div className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">
          PLANNING
        </div>
        <h1 className="text-white text-2xl sm:text-3xl md:text-[40px] font-bold mb-4 sm:mb-6">
          Semaines du 20 avril - 1er mai
        </h1>
      </div>

      {/* Bandeau de rappel */}
      <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-3 sm:p-4 mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3">
        <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-orange-400 flex-shrink-0" />
        <p className="text-orange-300 text-xs sm:text-sm font-medium">
          Rappel : Workshop ETN-NEURO aujourd'hui 14h
        </p>
      </div>

      {/* Semaine 1 */}
      <div className="mb-6 sm:mb-8">
        <h2 className="text-white font-semibold mb-3 sm:mb-4">Semaine du 20 avril</h2>
        <div className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg overflow-x-auto hover:border-[rgba(59,130,246,0.4)] transition-colors">
        <div className="flex border-b border-white/10 min-w-[700px]">
          {/* Colonne des heures */}
          <div className="w-12 sm:w-16 flex-shrink-0"></div>

          {/* En-têtes des jours */}
          {days.map((day, index) => (
            <div
              key={index}
              className="flex-1 text-center py-3 sm:py-4 border-l border-white/10 text-white font-medium text-sm sm:text-base"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Grille horaire */}
        <div className="flex min-w-[700px]">
          {/* Colonne des heures */}
          <div className="w-12 sm:w-16 flex-shrink-0">
            {hours.map((hour) => (
              <div
                key={hour}
                className="h-[50px] sm:h-[60px] flex items-start justify-end pr-1 sm:pr-2 text-gray-500 text-xs"
              >
                {hour}h
              </div>
            ))}
          </div>

          {/* Colonnes des jours */}
          {days.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className="flex-1 border-l border-white/10 relative"
            >
              {/* Lignes horaires */}
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="h-[50px] sm:h-[60px] border-b border-white/10 hover:bg-white/5 transition-colors"
                ></div>
              ))}

              {/* Événements */}
              {eventsWeek1
                .filter((event) => event.day === dayIndex)
                .map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className={`absolute left-1 right-1 ${event.color} border-l-4 ${event.borderColor} rounded px-2 py-1 overflow-hidden`}
                    style={getEventStyle(event)}
                  >
                    <div className="text-white text-xs font-medium">
                      {event.title}
                    </div>
                    {event.isDeadline && (
                      <div className="text-white/80 text-[10px]">
                        23h59
                      </div>
                    )}
                  </div>
                ))}
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* Semaine 2 */}
      <div className="mb-8 sm:mb-12">
        <h2 className="text-white font-semibold mb-3 sm:mb-4">Semaine du 27 avril</h2>
        <div className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg overflow-x-auto hover:border-[rgba(59,130,246,0.4)] transition-colors">
        <div className="flex border-b border-white/10 min-w-[700px]">
          {/* Colonne des heures */}
          <div className="w-12 sm:w-16 flex-shrink-0"></div>

          {/* En-têtes des jours */}
          {days.map((day, index) => (
            <div
              key={index}
              className="flex-1 text-center py-3 sm:py-4 border-l border-white/10 text-white font-medium text-sm sm:text-base"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Grille horaire */}
        <div className="flex min-w-[700px]">
          {/* Colonne des heures */}
          <div className="w-12 sm:w-16 flex-shrink-0">
            {hours.map((hour) => (
              <div
                key={hour}
                className="h-[50px] sm:h-[60px] flex items-start justify-end pr-1 sm:pr-2 text-gray-500 text-xs"
              >
                {hour}h
              </div>
            ))}
          </div>

          {/* Colonnes des jours */}
          {days.map((day, dayIndex) => (
            <div
              key={dayIndex}
              className="flex-1 border-l border-white/10 relative"
            >
              {/* Lignes horaires */}
              {hours.map((hour) => (
                <div
                  key={hour}
                  className="h-[50px] sm:h-[60px] border-b border-white/10 hover:bg-white/5 transition-colors"
                ></div>
              ))}

              {/* Événements */}
              {eventsWeek2
                .filter((event) => event.day === dayIndex)
                .map((event, eventIndex) => (
                  <div
                    key={eventIndex}
                    className={`absolute left-1 right-1 ${event.color} border-l-4 ${event.borderColor} rounded px-2 py-1 overflow-hidden ${event.isHoliday ? 'opacity-60 line-through' : ''}`}
                    style={getEventStyle(event)}
                  >
                    <div className="text-white text-xs font-medium">
                      {event.title}
                    </div>
                  </div>
                ))}
            </div>
          ))}
        </div>
        </div>
      </div>

      {/* Événements à venir */}
      <div>
        <h2 className="text-white text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Événements à venir</h2>
        <div className="space-y-3">
          {upcomingEvents.map((event, index) => (
            <div
              key={index}
              className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg p-4 hover:border-[rgba(59,130,246,0.4)] transition-all flex items-center gap-4"
            >
              <div className={`w-1 h-12 ${event.color} rounded-full`}></div>
              <div>
                <h3 className="text-white font-medium">{event.title}</h3>
                <p className="text-gray-400 text-sm">{event.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
