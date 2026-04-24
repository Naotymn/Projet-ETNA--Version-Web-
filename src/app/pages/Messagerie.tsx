import { Send } from 'lucide-react';
import { useState } from 'react';

export function Messagerie() {
  const [selectedConversation, setSelectedConversation] = useState('admin');
  const [message, setMessage] = useState('');

  const conversationCategories = [
    {
      category: "PROFESSEURS",
      conversations: [
        {
          id: 'prof-angu',
          name: "Prof IDV-ANGU",
          lastMessage: "Le TP sera disponible demain",
          time: "17 avril",
          unread: false
        },
        {
          id: 'prof-neuro',
          name: "Prof ETN-NEURO",
          lastMessage: "Excellente présentation !",
          time: "16 avril",
          unread: false
        }
      ]
    },
    {
      category: "ADMINISTRATION",
      conversations: [
        {
          id: 'admin',
          name: "Administration ETNA",
          lastMessage: "Merci pour votre retour rapide",
          time: "Il y a 2h",
          unread: true
        },
        {
          id: 'scolarite',
          name: "Service scolarité",
          lastMessage: "Votre dossier a été validé",
          time: "18 avril",
          unread: false
        }
      ]
    },
    {
      category: "CAREER CENTER",
      conversations: [
        {
          id: 'resp-alternance',
          name: "Responsable alternance",
          lastMessage: "J'ai une offre pour vous",
          time: "Hier 14h00",
          unread: true
        },
        {
          id: 'coach',
          name: "Coach carrière",
          lastMessage: "RDV fixé pour vendredi",
          time: "19 avril",
          unread: false
        }
      ]
    },
    {
      category: "PÉDAGOGIE",
      conversations: [
        {
          id: 'responsable',
          name: "Responsable pédagogique",
          lastMessage: "Concernant votre demande de stage...",
          time: "Hier 15h30",
          unread: true
        },
        {
          id: 'tuteur',
          name: "Tuteur de stage",
          lastMessage: "Rapport à rendre le 30/04",
          time: "20 avril",
          unread: false
        }
      ]
    }
  ];

  const messages = [
    {
      id: 1,
      sender: 'admin',
      content: "Bonjour, nous avons bien reçu votre demande concernant votre inscription à l'événement Tech Conference 2026.",
      time: "14h20",
      isOwn: false
    },
    {
      id: 2,
      sender: 'me',
      content: "Merci ! Je voulais confirmer la date et l'horaire de début.",
      time: "14h45",
      isOwn: true
    },
    {
      id: 3,
      sender: 'admin',
      content: "L'événement aura lieu le 25 avril à 9h00 dans l'amphithéâtre principal. Merci pour votre retour rapide.",
      time: "15h10",
      isOwn: false
    }
  ];

  const handleSend = () => {
    if (message.trim()) {
      // Logique d'envoi ici
      setMessage('');
    }
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-12 md:py-16">
      {/* Hero Section */}
      <div className="mb-6 sm:mb-8">
        <div className="text-gray-400 text-xs font-semibold tracking-widest uppercase mb-3">
          MESSAGERIE
        </div>
        <h1 className="text-white text-2xl sm:text-3xl md:text-[40px] font-bold mb-4 sm:mb-6">
          Messages
        </h1>
      </div>

      {/* Zone de messagerie */}
      <div className="grid grid-cols-1 lg:grid-cols-[320px_1fr] gap-4 lg:gap-6 h-auto lg:h-[600px]">
        {/* Sidebar gauche - Liste des conversations */}
        <div className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg overflow-hidden flex flex-col hover:border-[rgba(59,130,246,0.4)] transition-colors h-[400px] lg:h-auto">
          <div className="p-4 border-b border-white/10">
            <h2 className="text-white font-semibold">Conversations</h2>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversationCategories.map((category, catIndex) => (
              <div key={catIndex}>
                {/* Header de catégorie */}
                <div className="px-4 pt-4 pb-2">
                  <h3 className="text-gray-500 text-[10px] font-semibold tracking-widest uppercase">
                    {category.category}
                  </h3>
                </div>

                {/* Conversations de la catégorie */}
                {category.conversations.map((conv) => (
                  <button
                    key={conv.id}
                    onClick={() => setSelectedConversation(conv.id)}
                    className={`w-full p-4 border-b border-white/10 hover:bg-[rgba(59,130,246,0.1)] transition-colors text-left ${
                      selectedConversation === conv.id ? 'bg-[rgba(59,130,246,0.15)]' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {conv.unread && (
                        <div className="w-2 h-2 rounded-full bg-[#3B82F6] mt-2 flex-shrink-0"></div>
                      )}
                      {!conv.unread && (
                        <div className="w-2 h-2 mt-2 flex-shrink-0"></div>
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className={`text-sm ${conv.unread ? 'text-white font-semibold' : 'text-gray-300'}`}>
                            {conv.name}
                          </h3>
                        </div>
                        <p className="text-xs text-gray-400 truncate">{conv.lastMessage}</p>
                        <p className="text-xs text-gray-500 mt-1">{conv.time}</p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Zone principale - Conversation */}
        <div className="bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] rounded-lg flex flex-col overflow-hidden hover:border-[rgba(59,130,246,0.4)] transition-colors h-[500px] lg:h-auto">
          {/* En-tête conversation */}
          <div className="p-4 border-b border-white/10">
            <h2 className="text-white font-semibold">Administration ETNA</h2>
            <p className="text-xs text-gray-400 mt-1">Service administratif</p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[70%] rounded-lg px-4 py-3 ${
                    msg.isOwn
                      ? 'bg-[#3B82F6] text-white'
                      : 'bg-[rgba(15,25,40,0.8)] border border-[rgba(59,130,246,0.15)] text-gray-200'
                  }`}
                >
                  <p className="text-sm">{msg.content}</p>
                  <p
                    className={`text-xs mt-2 ${
                      msg.isOwn ? 'text-blue-100' : 'text-gray-500'
                    }`}
                  >
                    {msg.time}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Champ de réponse */}
          <div className="p-4 border-t border-white/10">
            <div className="flex gap-3">
              <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Écrivez votre message..."
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-[#3B82F6]"
              />
              <button
                onClick={handleSend}
                className="bg-[#3B82F6] hover:bg-[#60A5FA] text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
