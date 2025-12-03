import React from 'react';
import { VerificationCard } from './components/VerificationCard';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 text-right" dir="rtl">
      
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
      </div>

      <div className="z-10 w-full flex justify-center">
        <VerificationCard />
      </div>

      <footer className="mt-8 text-center text-gray-400 text-sm z-10">
        <p>&copy; {new Date().getFullYear()} מערכת אימות נתונים. כל הזכויות שמורות.</p>
      </footer>
    </div>
  );
};

export default App;