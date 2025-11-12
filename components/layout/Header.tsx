
import React from 'react';
import { ICONS } from '../../constants';
import Avatar from '../ui/Avatar';

interface HeaderProps {
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <header className="sticky top-0 z-10 bg-secondary/80 backdrop-blur-md border-b border-border-color">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <h1 className="text-2xl font-bold text-accent">COLLAB</h1>
          <div className="hidden md:flex items-center bg-primary border border-border-color rounded-full px-4 py-2 w-full max-w-xs">
            {ICONS.SEARCH}
            <input 
              type="text" 
              placeholder="Search COLLAB" 
              className="bg-transparent focus:outline-none ml-2 w-full text-text-primary placeholder-text-secondary"
            />
          </div>
          <div className="flex items-center gap-4">
            <div className="relative cursor-pointer">
                {ICONS.NOTIFICATIONS}
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
                </span>
            </div>
            <div className="cursor-pointer" onClick={onLogout}>
              <Avatar src="https://picsum.photos/id/237/100/100" alt="User Avatar" size="sm" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
