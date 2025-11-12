
import React from 'react';
import Button from '../ui/Button';
import { ICONS } from '../../constants';

interface LoginPageProps {
  onLogin: () => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-primary">
      <div className="w-full max-w-md p-8 space-y-8 bg-secondary rounded-xl shadow-lg text-center">
        <div>
          <h1 className="text-5xl font-bold text-accent">COLLAB</h1>
          <p className="mt-2 text-text-secondary">Connect, Create, and Collaborate.</p>
        </div>
        <div className="pt-8">
            <p className="text-sm text-text-secondary mb-4">Join the conversation.</p>
             <Button onClick={onLogin} className="w-full text-lg">
                {ICONS.GOOGLE}
                Sign in with Google
             </Button>
             <p className="text-xs text-gray-500 mt-4">
                This is a demo. Clicking will log you in without Google authentication.
             </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
