import React, { useEffect, useState } from 'react';
import { LogIn, ShieldCheck, X } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function SignInRequiredModal() {
  const { signInModal, closeSignInModal, signInWithGoogle, user } = useApp();
  const [signingIn, setSigningIn] = useState(false);

  useEffect(() => {
    if (user && signInModal.open) {
      closeSignInModal();
    }
  }, [user, signInModal.open, closeSignInModal]);

  useEffect(() => {
    if (!signInModal.open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSignInModal();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [signInModal.open, closeSignInModal]);

  if (!signInModal.open) return null;

  const handleGoogleSignIn = async () => {
    setSigningIn(true);
    try {
      await signInWithGoogle();
      closeSignInModal();
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="signin-required-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeSignInModal();
      }}
    >
      <div className="fluent-card w-full max-w-md p-6 shadow-xl relative space-y-4">
        <button
          type="button"
          onClick={closeSignInModal}
          aria-label="Close sign-in dialog"
          className="absolute right-4 top-4 p-1 rounded hover:bg-[#F5F5F5] dark:hover:bg-[#333333] text-[#616161] dark:text-[#ADADAD] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="space-y-1.5 pr-6">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F6CBD] dark:text-[#479EF5]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Account Required</span>
          </div>
          <h2
            id="signin-required-title"
            className="text-lg font-bold text-[#242424] dark:text-white"
          >
            Sign in to continue
          </h2>
          <p className="text-xs sm:text-sm text-[#616161] dark:text-[#ADADAD] leading-relaxed">
            Sign in with Google to {signInModal.reason || 'perform this action'}. All mock attempts, custom quizzes, chapter progress, formula bookmarks, and saved tests are stored directly in your account immediately.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={closeSignInModal}
            className="fluent-btn-secondary h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            disabled={signingIn}
            onClick={() => void handleGoogleSignIn()}
            className="fluent-btn-primary inline-flex items-center gap-1.5 h-9 px-4 text-xs whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-60"
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>{signingIn ? 'Signing in...' : 'Sign In with Google'}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
