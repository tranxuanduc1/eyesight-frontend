"use client";

import { useState, useEffect, useRef } from 'react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'ai';
}

interface ChatBoxProps {
  onSendMessage: (message: string) => void;
  messages: Message[];
}

export default function ChatBox({ onSendMessage, messages }: ChatBoxProps) {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const handleSend = () => {
    if (newMessage.trim() === '') return;
    onSendMessage(newMessage);
    setNewMessage('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md h-full flex flex-col">
      <div className="border-b border-gray-200 dark:border-gray-700 px-6 py-4">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Eye Health Assistant</h2>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 h-[calc(100vh-250px)]">
        {messages.map((message) => (
          <div 
            key={message.id} 
            className={`max-w-[85%] rounded-lg p-4 ${
              message.sender === 'ai' 
                ? 'bg-blue-100 dark:bg-blue-900/50 text-gray-800 dark:text-gray-200 mr-auto' 
                : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 ml-auto'
            }`}
          >
            {message.text}
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyPress}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-l-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            placeholder="Type your message..."
          />
          <button
            type="button"
            onClick={handleSend}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-r-md transition duration-300"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}