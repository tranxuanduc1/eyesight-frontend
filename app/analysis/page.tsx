"use client";

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';
import ChatBox from '@/components/ChatBox';
import { ChatMessage } from '@/lib/chatUtils';

export default function Analysis() {
  const [leftImage, setLeftImage] = useState<File | null>(null);
  const [rightImage, setRightImage] = useState<File | null>(null);
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('male');
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 1, text: "Upload both eye images to begin.", sender: 'ai' }
  ]);

  const handleImageSelect = (side: 'left' | 'right', file: File | null) => {
    if (side === 'left') {
      setLeftImage(file);
    } else {
      setRightImage(file);
    }
  };

  const handleSendMessage = (message: string) => {
    // Add user message
    const newUserMessage: ChatMessage = {
      id: messages.length + 1,
      text: message,
      sender: 'user'
    };
    
    setMessages(prev => [...prev, newUserMessage]);
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: messages.length + 2,
        text: "I'm analyzing your request. Please make sure both eye images are uploaded for a comprehensive assessment.",
        sender: 'ai'
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
  };

  const handleAnalyze = () => {
    if (!leftImage || !rightImage) {
      const errorMessage: ChatMessage = {
        id: messages.length + 1,
        text: "Please upload both left and right eye images before analysis.",
        sender: 'ai'
      };
      setMessages(prev => [...prev, errorMessage]);
      return;
    }

    const analyzeMessage: ChatMessage = {
      id: messages.length + 1,
      text: "Analyzing images... Based on your scans, I'm evaluating for signs of diabetic retinopathy and other conditions.",
      sender: 'ai'
    };
    setMessages(prev => [...prev, analyzeMessage]);
  };

  return (
    <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
          <span className="block">Upload Fundus Images for Analysis</span>
        </h1>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Left Column - Image Upload and Inputs */}
        <div className="flex-1">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <ImageUpload 
                side="left" 
                onImageSelect={handleImageSelect} 
                selectedImage={leftImage} 
              />
              <ImageUpload 
                side="right" 
                onImageSelect={handleImageSelect} 
                selectedImage={rightImage} 
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label htmlFor="age" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Age
                </label>
                <input
                  type="number"
                  id="age"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="e.g., 35"
                />
              </div>
              
              <div>
                <label htmlFor="gender" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Gender
                </label>
                <select
                  id="gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAnalyze}
              className="w-full inline-flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-accent hover:bg-emerald-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent transition-colors"
            >
              Analyze Images
            </button>
          </div>
        </div>

        {/* Right Column - Chat Panel */}
        <div className="w-full lg:w-96">
          <ChatBox 
            onSendMessage={handleSendMessage} 
            messages={messages} 
          />
        </div>
      </div>
    </div>
  );
}