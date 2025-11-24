import React from 'react';
import ReactMarkdown from 'react-markdown';
import { Message, Role } from '../types';
import { UserIcon, MoustacheIcon } from './Icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === Role.MODEL;

  return (
    <div className={`flex w-full ${isModel ? 'justify-start' : 'justify-end'} mb-6 group`}>
      <div className={`flex max-w-[85%] md:max-w-[70%] ${isModel ? 'flex-row' : 'flex-row-reverse'} gap-3 items-start`}>
        
        {/* Avatar */}
        <div 
          className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center border-2 
          ${isModel 
            ? 'bg-movember-white text-movember-black border-movember-yellow' 
            : 'bg-movember-black text-movember-white border-white'
          }`}
        >
          {isModel ? <MoustacheIcon /> : <UserIcon />}
        </div>

        {/* Message Bubble */}
        <div 
          className={`flex flex-col p-4 rounded-2xl shadow-md text-sm md:text-base leading-relaxed break-words
          ${isModel 
            ? 'bg-movember-white text-movember-black rounded-tl-none' 
            : 'bg-movember-yellow text-movember-black font-medium rounded-tr-none'
          } ${message.isError ? 'border-2 border-red-500 bg-red-50' : ''}`}
        >
          {isModel ? (
            <div className="prose prose-sm prose-p:my-1 prose-ul:my-1 prose-li:my-0 max-w-none">
              <ReactMarkdown>{message.text}</ReactMarkdown>
            </div>
          ) : (
             <p className="whitespace-pre-wrap">{message.text}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;