import { Calendar, Info, GraduationCap, MessageCircle, ThumbsUp, Archive } from 'lucide-react';

export function Murs() {
  const sections = [
    {
      icon: Calendar,
      name: "Événements",
      description: "Actualités et événements ETNA",
      unread: 124,
      color: "bg-[#3B82F6]"
    },
    {
      icon: Info,
      name: "Informations",
      description: "Annonces officielles de l'école",
      unread: 146,
      color: "bg-purple-500"
    },
    {
      icon: GraduationCap,
      name: "Career Center",
      description: "Accompagnement carrière et réseau alumni",
      unread: 8,
      color: "bg-green-500"
    }
  ];

  const recentPosts = [
    {
      id: 1,
      section: "Événements",
      sectionColor: "bg-[#3B82F6]",
      author: "Administration ETNA",
      title: "Hackathon Inter-écoles 2026",
      content: "Save the date ! Le hackathon inter-écoles aura lieu le 15 mai prochain. Inscriptions ouvertes dès maintenant.",
      time: "Il y a 2h",
      likes: 24,
      comments: 8
    },
    {
      id: 2,
      section: "Offres d'alternance",
      sectionColor: "bg-green-500",
      author: "TechCorp",
      title: "Développeur Full-Stack React/Node.js",
      content: "TechCorp recherche un alternant développeur full-stack pour rejoindre notre équipe produit. Stack : React, Node.js, PostgreSQL.",
      time: "Il y a 5h",
      likes: 42,
      comments: 15
    },
    {
      id: 3,
      section: "Informations",
      sectionColor: "bg-purple-500",
      author: "Service pédagogique",
      title: "Modification du planning semaine 18",
      content: "En raison d'un événement exceptionnel, le cours de mercredi après-midi est reporté au jeudi matin.",
      time: "Hier 16h30",
      likes: 18,
      comments: 5
    },
    {
      id: 4,
      section: "Dépôt de CV",
      sectionColor: "bg-orange-500",
      author: "Marie Dubois",
      title: "CV disponible - Profil DevOps",
      content: "Étudiante en 4ème année, spécialisation DevOps. À la recherche d'une alternance pour septembre 2026.",
      time: "Hier 10h15",
      likes: 12,
      comments: 3
    },
    {
      id: 5,
      section: "Événements",
      sectionColor: "bg-[#3B82F6]",
      author: "Association étudiante",
      title: "Soirée networking le 28 avril",
      content: "Rencontre avec des professionnels du secteur tech. Inscription gratuite, places limitées !",
      time: "18 avril",
      likes: 56,
      comments: 22
    }
  ];

  const archivedPosts = [
    {
      id: 6,
      section: "Événements",
      sectionColor: "bg-[#3B82F6]",
      author: "Administration ETNA",
      title: "Journée portes ouvertes Mars 2026",
      content: "La journée portes ouvertes s'est tenue le 15 mars avec plus de 200 visiteurs. Merci à tous les participants !",
      time: "15 mars",
      likes: 89,
      comments: 34,
      archived: true
    },
    {
      id: 7,
      section: "Informations",
      sectionColor: "bg-purple-500",
      author: "Direction",
      title: "Mise à jour règlement intérieur",
      content: "Le règlement intérieur a été mis à jour concernant les modalités de télétravail et de présence obligatoire.",
      time: "1er mars",
      likes: 45,
      comments: 12,
      archived: true
    }
  ];

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      {/* Hero Section */}
      <div className="mb-8 sm:mb-12">
        <div className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">
          COMMUNAUTÉ
        </div>
        <h1 className="text-white text-2xl sm:text-3xl md:text-[40px] font-bold mb-4 sm:mb-6">
          Murs
        </h1>
      </div>

      {/* Grille des sections */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <button
              key={index}
              className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg p-6 hover:border-[rgba(59,130,246,0.4)] transition-all group text-left"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${section.color} w-12 h-12 rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="bg-white/10 text-gray-300 text-xs font-medium px-3 py-1 rounded-full">
                  {section.name === "Career Center" ? `${section.unread} nouveaux` : `${section.unread} non lus`}
                </div>
              </div>
              <h3 className="text-white text-lg font-semibold mb-2 group-hover:text-[#3B82F6] transition-colors">
                {section.name}
              </h3>
              <p className="text-gray-400 text-sm">
                {section.description}
              </p>
            </button>
          );
        })}
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-[#3B82F6]/30 to-transparent mb-8"></div>

      {/* Posts récents */}
      <div>
        <h2 className="text-white text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Posts récents</h2>
        <div className="space-y-4">
          {recentPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg p-5 hover:border-[rgba(59,130,246,0.4)] transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4">
                {/* Indicateur de section */}
                <div className={`w-1 h-full ${post.sectionColor} rounded-full flex-shrink-0`}></div>

                <div className="flex-1 min-w-0">
                  {/* En-tête */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-2 h-2 rounded-full ${post.sectionColor}`}></div>
                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                      {post.section}
                    </span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-400">{post.author}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{post.time}</span>
                  </div>

                  {/* Contenu */}
                  <h3 className="text-white font-semibold mb-2">{post.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{post.content}</p>

                  {/* Actions */}
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#3B82F6] transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-xs">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#3B82F6] transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-xs">{post.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section Archives */}
      <div className="mt-8 sm:mt-12">
        <div className="flex items-center gap-3 mb-4 sm:mb-6">
          <Archive className="w-5 h-5 text-gray-500" />
          <h2 className="text-white text-lg sm:text-xl font-semibold">Archives</h2>
        </div>
        <div className="space-y-4 opacity-60">
          {archivedPosts.map((post) => (
            <div
              key={post.id}
              className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg p-5 hover:border-[rgba(59,130,246,0.4)] transition-all cursor-pointer"
            >
              <div className="flex items-start gap-4">
                {/* Indicateur de section */}
                <div className={`w-1 h-full ${post.sectionColor} rounded-full flex-shrink-0`}></div>

                <div className="flex-1 min-w-0">
                  {/* En-tête */}
                  <div className="flex items-center gap-3 mb-2">
                    <div className={`w-2 h-2 rounded-full ${post.sectionColor}`}></div>
                    <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                      {post.section}
                    </span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-400">{post.author}</span>
                    <span className="text-xs text-gray-500">•</span>
                    <span className="text-xs text-gray-500">{post.time}</span>
                    <div className="bg-gray-500/20 border border-gray-500/30 text-gray-400 text-xs px-2 py-0.5 rounded-full ml-2">
                      Archivé
                    </div>
                  </div>

                  {/* Contenu */}
                  <h3 className="text-white font-semibold mb-2">{post.title}</h3>
                  <p className="text-gray-300 text-sm mb-4">{post.content}</p>

                  {/* Actions */}
                  <div className="flex items-center gap-6">
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#3B82F6] transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-xs">{post.likes}</span>
                    </button>
                    <button className="flex items-center gap-2 text-gray-400 hover:text-[#3B82F6] transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      <span className="text-xs">{post.comments}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
