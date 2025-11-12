
import React from 'react';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';

const FollowSuggestion = ({ name, username, avatarUrl }: { name: string, username: string, avatarUrl: string }) => (
    <div className="flex items-center justify-between p-3 hover:bg-border-color/50 rounded-lg transition-colors">
        <div className="flex items-center gap-3">
            <Avatar src={avatarUrl} alt={name} size="sm" />
            <div>
                <p className="font-bold text-text-primary">{name}</p>
                <p className="text-sm text-text-secondary">@{username}</p>
            </div>
        </div>
        <Button variant="secondary" className="px-3 py-1 text-sm">Follow</Button>
    </div>
);

const TrendingTopic = ({ category, topic, posts }: { category: string, topic: string, posts: string }) => (
    <div className="p-3 hover:bg-border-color/50 rounded-lg transition-colors cursor-pointer">
        <p className="text-sm text-text-secondary">{category} · Trending</p>
        <p className="font-bold text-text-primary">{topic}</p>
        <p className="text-sm text-text-secondary">{posts} posts</p>
    </div>
);


const RightSidebar: React.FC = () => {
    return (
        <aside className="p-4 space-y-6">
            <div className="bg-secondary p-4 rounded-xl border border-border-color">
                <h2 className="text-xl font-bold mb-4">Who to follow</h2>
                <div className="space-y-2">
                    <FollowSuggestion name="Elon Musk" username="elonmusk" avatarUrl="https://picsum.photos/id/1/200/200" />
                    <FollowSuggestion name="React" username="reactjs" avatarUrl="https://picsum.photos/id/40/200/200" />
                    <FollowSuggestion name="Tailwind CSS" username="tailwindcss" avatarUrl="https://picsum.photos/id/48/200/200" />
                </div>
            </div>
             <div className="bg-secondary p-4 rounded-xl border border-border-color">
                <h2 className="text-xl font-bold mb-4">Trends for you</h2>
                <div className="space-y-1">
                    <TrendingTopic category="Technology" topic="#React18" posts="15.2K" />
                    <TrendingTopic category="Business" topic="Gemini API" posts="9,874" />
                    <TrendingTopic category="Design" topic="#DarkMode" posts="120K" />
                </div>
            </div>
        </aside>
    );
};

export default RightSidebar;
