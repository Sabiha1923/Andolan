import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, User, LogIn } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface RegistrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RegistrationModal({ isOpen, onClose }: RegistrationModalProps) {
  const { signInWithGoogle, user } = useAuth();
  
  if (!isOpen) return null;

  const handleGoogleSignIn = async () => {
    try {
      await signInWithGoogle();
      onClose();
    } catch (error) {
      console.error("Sign in failed:", error);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100"
        >
          <div className="p-10 md:p-14">
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 p-3 bg-slate-50 rounded-full text-slate-400 hover:text-red-600 transition-colors"
            >
              <X size={20} />
            </button>

            <div className="mb-12">
              <div className="w-16 h-16 bg-red-600 text-white flex items-center justify-center mb-8 rounded-3xl shadow-lg shadow-red-200">
                <User size={32} />
              </div>
              <h2 className="text-4xl font-black text-slate-900 mb-4 tracking-tight uppercase">
                {user ? "Welcome Back" : "Join the Movement"}
              </h2>
              <p className="text-slate-500 font-medium text-lg leading-snug">
                {user 
                  ? `Logged in as ${user.displayName || user.email}` 
                  : "Every voice adds strength to the collective goal. Be part of Andolan."}
              </p>
            </div>

            {!user ? (
              <div className="space-y-6">
                <button 
                  onClick={handleGoogleSignIn}
                  className="w-full py-5 bg-white border-2 border-slate-100 text-slate-900 rounded-[1.5rem] font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-4 shadow-sm hover:shadow-md"
                >
                  <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
                  Continue with Google
                </button>

                <div className="flex items-center gap-4 pt-6">
                  <div className="h-px bg-slate-100 flex-1" />
                  <span className="text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">Secure Auth</span>
                  <div className="h-px bg-slate-100 flex-1" />
                </div>
                
                <p className="text-center text-xs text-slate-400 font-medium">
                  By joining, you agree to our terms of participation and data privacy standards.
                </p>
              </div>
            ) : (
              <div className="space-y-6">
                <button 
                  onClick={onClose}
                  className="w-full py-5 bg-slate-900 text-white rounded-[1.5rem] font-bold text-lg hover:bg-slate-800 transition-all shadow-xl hover:-translate-y-1 uppercase tracking-widest"
                >
                  Enter Dashboard
                </button>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
