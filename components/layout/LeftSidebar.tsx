
import React from 'react';
import { ICONS } from '../../constants';
import Button from '../ui/Button';

const NavItem = ({ icon, label }: { icon: React.ReactNode, label: string }) => (
    <a href="#" className="flex items-center gap-4 px-4 py-3 rounded-full hover:bg-border-color transition-colors duration-200">
        {icon}
        <span className="text-xl font-medium">{label}</span>
    </a>
);

const LeftSidebar: React.FC = () => {
    return (
        <aside className="p-4 space-y-4">
            <nav className="flex flex-col space-y-2">
                <NavItem icon={ICONS.HOME} label="Home" />
                <NavItem icon={ICONS.EXPLORE} label="Explore" />
                <NavItem icon={ICONS.NOTIFICATIONS} label="Notifications" />
                <NavItem icon={ICONS.MESSAGES} label="Messages" />
                <NavItem icon={ICONS.BOOKMARKS} label="Bookmarks" />
                <NavItem icon={ICONS.PROFILE} label="Profile" />
            </nav>
            <Button className="w-full text-lg mt-4">
                Post
            </Button>
        </aside>
    );
};

export default LeftSidebar;
