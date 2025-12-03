import React, { useState, useCallback } from 'react';
import { ShieldCheck, Loader2, Lock, ArrowLeft } from 'lucide-react';
import { submitVerificationCode } from '../services/formService';

export const VerificationCard: React.FC = () => {
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code || code.length < 3) {
      setError('נא להזין קוד תקין');
      return;
    }

    setIsSubmitting(true);
    setError(null);

    const result = await submitVerificationCode({
      code,
      timestamp: new Date().toISOString(),
    });

    setIsSubmitting(false);

    if (result.status === 'success') {
      setSubmitted(true);
    } else {
      setError(result.message);
    }
  }, [code]);

  if (submitted) {
    return (
      <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl text-center border border-gray-100">
        <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldCheck size={32} />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">אימות הושלם</h2>
        <p className="text-gray-600 mb-6">
          תודה רבה. זהותך אומתה בהצלחה והפרטים נקלטו במערכת.
        </p>
        <button
          onClick={() => window.location.reload()}
          className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
        >
          חזור לדף הבית
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-xl border border-gray-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>
      
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center shadow-sm">
          <Lock size={32} />
        </div>
      </div>

      <h1 className="text-2xl font-bold text-center text-gray-900 mb-3">
        אימות אבטחה
      </h1>
      
      <p className="text-center text-gray-600 mb-8 leading-relaxed">
        למען אבטחת החשבון יש לעשות אימות, ולכתוב בשדה את הקוד שקיבלת בSMS
      </p>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label 
            htmlFor="verification-code" 
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            קוד אימות (SMS)
          </label>
          <div className="relative">
            <input
              id="verification-code"
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="הזן את הקוד כאן"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all text-lg text-center tracking-widest"
              disabled={isSubmitting}
            />
          </div>
          {error && (
            <p className="mt-2 text-sm text-red-600 flex items-center gap-1 justify-center">
              <span>⚠️</span> {error}
            </p>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 px-4 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              <span>מאמת...</span>
            </>
          ) : (
            <>
              <span>אמת זהות</span>
              <ArrowLeft size={18} />
            </>
          )}
        </button>
      </form>

      <div className="mt-8 pt-6 border-t border-gray-100 text-center">
        <p className="text-xs text-gray-400 flex items-center justify-center gap-1">
          <ShieldCheck size={12} />
          מאובטח באמצעות הצפנת SSL
        </p>
      </div>
    </div>
  );
};