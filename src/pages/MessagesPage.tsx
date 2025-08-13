import React, { useState } from 'react';
import { 
  Send, 
  Search, 
  Shield, 
  Users, 
  MessageCircle, 
  Phone, 
  Video,
  MoreVertical,
  Lock,
  CheckCircle,
  Clock
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface Message {
  id: string;
  content: string;
  timestamp: string;
  senderId: string;
  isEncrypted: boolean;
  type: 'text' | 'image' | 'file';
}

interface Conversation {
  id: string;
  participant: {
    name: string;
    avatar: string;
    role: 'journalist' | 'citizen_reporter';
    isVerified: boolean;
    isOnline: boolean;
  };
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  isEncrypted: boolean;
  messages: Message[];
}

export default function MessagesPage() {
  const { user } = useAuth();
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const conversations: Conversation[] = [
    {
      id: '1',
      participant: {
        name: 'Alex Rivera',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        role: 'journalist',
        isVerified: true,
        isOnline: true
      },
      lastMessage: 'I have some exclusive footage from the downtown incident',
      lastMessageTime: '2 min ago',
      unreadCount: 2,
      isEncrypted: true,
      messages: [
        {
          id: '1',
          content: 'Hey, are you covering the downtown story?',
          timestamp: '2025-01-15T10:30:00Z',
          senderId: '2',
          isEncrypted: true,
          type: 'text'
        },
        {
          id: '2',
          content: 'Yes, I was just there. The situation is quite serious.',
          timestamp: '2025-01-15T10:32:00Z',
          senderId: user?.id || '1',
          isEncrypted: true,
          type: 'text'
        },
        {
          id: '3',
          content: 'I have some exclusive footage from the downtown incident',
          timestamp: '2025-01-15T10:35:00Z',
          senderId: '2',
          isEncrypted: true,
          type: 'text'
        }
      ]
    },
    {
      id: '2',
      participant: {
        name: 'Maria Santos',
        avatar: 'https://images.pexels.com/photos/2381069/pexels-photo-2381069.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        role: 'citizen_reporter',
        isVerified: false,
        isOnline: false
      },
      lastMessage: 'Thanks for the collaboration opportunity!',
      lastMessageTime: '1 hour ago',
      unreadCount: 0,
      isEncrypted: false,
      messages: [
        {
          id: '1',
          content: 'Would you be interested in collaborating on the environmental piece?',
          timestamp: '2025-01-15T09:00:00Z',
          senderId: user?.id || '1',
          isEncrypted: false,
          type: 'text'
        },
        {
          id: '2',
          content: 'Thanks for the collaboration opportunity!',
          timestamp: '2025-01-15T09:30:00Z',
          senderId: '3',
          isEncrypted: false,
          type: 'text'
        }
      ]
    },
    {
      id: '3',
      participant: {
        name: 'David Kim',
        avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&fit=crop',
        role: 'journalist',
        isVerified: true,
        isOnline: true
      },
      lastMessage: 'The documents you shared are very insightful',
      lastMessageTime: '3 hours ago',
      unreadCount: 0,
      isEncrypted: true,
      messages: []
    }
  ];

  const filteredConversations = conversations.filter(conv =>
    conv.participant.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedConv = conversations.find(conv => conv.id === selectedConversation);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return;

    // In a real app, this would send the message to the server
    console.log('Sending message:', newMessage);
    setNewMessage('');
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden" style={{ height: 'calc(100vh - 200px)' }}>
        <div className="flex h-full">
          {/* Conversations List */}
          <div className="w-1/3 border-r border-gray-200 flex flex-col">
            {/* Header */}
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900 mb-3">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search conversations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="flex-1 overflow-y-auto">
              {filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => setSelectedConversation(conversation.id)}
                  className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                    selectedConversation === conversation.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className="relative">
                      <img
                        src={conversation.participant.avatar}
                        alt={conversation.participant.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      {conversation.participant.isOnline && (
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center space-x-2 mb-1">
                        <h3 className="font-medium text-gray-900 truncate">{conversation.participant.name}</h3>
                        {conversation.participant.isVerified && (
                          <CheckCircle className="w-4 h-4 text-blue-500 flex-shrink-0" />
                        )}
                        {conversation.isEncrypted && (
                          <Lock className="w-3 h-3 text-green-500 flex-shrink-0" />
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-gray-500 truncate">{conversation.lastMessage}</p>
                        {conversation.unreadCount > 0 && (
                          <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-1 ml-2">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-400 mt-1">{conversation.lastMessageTime}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col">
            {selectedConv ? (
              <>
                {/* Chat Header */}
                <div className="p-4 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <img
                          src={selectedConv.participant.avatar}
                          alt={selectedConv.participant.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        {selectedConv.participant.isOnline && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium text-gray-900">{selectedConv.participant.name}</h3>
                          {selectedConv.participant.isVerified && (
                            <CheckCircle className="w-4 h-4 text-blue-500" />
                          )}
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-500">
                          <span className="capitalize">{selectedConv.participant.role.replace('_', ' ')}</span>
                          {selectedConv.isEncrypted && (
                            <>
                              <span>•</span>
                              <div className="flex items-center space-x-1 text-green-600">
                                <Shield className="w-3 h-3" />
                                <span>Encrypted</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                        <Phone className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                        <Video className="w-5 h-5" />
                      </button>
                      <button className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded-lg">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {selectedConv.messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${message.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                    >
                      <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.senderId === user?.id
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}>
                        <p className="text-sm">{message.content}</p>
                        <div className="flex items-center justify-end space-x-1 mt-1">
                          {message.isEncrypted && (
                            <Lock className="w-3 h-3 opacity-60" />
                          )}
                          <span className="text-xs opacity-60">
                            {formatTime(message.timestamp)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Message Input */}
                <div className="p-4 border-t border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="flex-1">
                      <input
                        type="text"
                        placeholder={selectedConv.isEncrypted ? "Type an encrypted message..." : "Type a message..."}
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <button
                      onClick={handleSendMessage}
                      disabled={!newMessage.trim()}
                      className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <Send className="w-5 h-5" />
                    </button>
                  </div>
                  {selectedConv.isEncrypted && (
                    <div className="flex items-center space-x-2 mt-2 text-xs text-green-600">
                      <Shield className="w-3 h-3" />
                      <span>Messages are end-to-end encrypted</span>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                  <p className="text-gray-500">Choose a conversation from the list to start messaging.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}