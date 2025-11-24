import React from 'react';

export const UserIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
  </svg>
);

export const MoustacheIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" fill="currentColor" className="w-8 h-8">
    <path d="M466.3 147.1c-14.7-27.6-38-48.4-65.7-58.8-31.3-11.7-65.6-7.2-96.1 12.7-25.2 16.4-48.6 46.1-48.6 46.1s-23.4-29.7-48.6-46.1c-30.5-19.9-64.8-24.4-96.1-12.7-27.7 10.4-51 31.2-65.7 58.8-15.6 29.3-18.6 64-8.5 97.7 8.3 27.8 28.6 51 57.3 65.4 25.1 12.6 54.2 14.6 81.3 5.6 28.5-9.4 51.5-31.5 64.6-62.1 6.8-15.9 15.6-15.9 22.4 0 13.1 30.6 36.1 52.7 64.6 62.1 27.1 9 56.2 7 81.3-5.6 28.7-14.4 49-37.6 57.3-65.4 10.1-33.7 7.1-68.4-8.5-97.7z"/>
  </svg>
);

export const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
  </svg>
);

export const LoadingSpinner = () => (
  <svg className="animate-spin h-5 w-5 text-movember-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);