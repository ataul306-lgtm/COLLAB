
import React from 'react';
import Header from './Header';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import Feed from '../feed/Feed';

interface MainLayoutProps {
    onLogout: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ onLogout }) => {
  return (
    <>
      <Header onLogout={onLogout} />
      <main className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-10 gap-8">
            <div className="hidden md:block md:col-span-1 lg:col-span-2">
                <LeftSidebar />
            </div>
            <div className="col-span-1 md:col-span-3 lg:col-span-5 border-x border-border-color min-h-screen">
                <Feed />
            </div>
            <div className="hidden lg:block lg:col-span-3">
                <RightSidebar />
            </div>
        </div>
      </main>
    </>
  );
};

export default MainLayout;
