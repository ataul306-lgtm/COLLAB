
import React, { useState, useEffect } from 'react';
import Header from './Header';
import LeftSidebar from './LeftSidebar';
import RightSidebar from './RightSidebar';
import Feed from '../feed/Feed';
import CreatePost from '../feed/CreatePost';
import { getPosts, createPost } from '../../services/postService';
import type { Post } from '../../types';

interface MainLayoutProps {
    onLogout: () => void;
}

const MainLayout: React.FC<MainLayoutProps> = ({ onLogout }) => {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  const handlePost = async (content: string) => {
    const newPost = await createPost({ content });
    setPosts(prevPosts => [newPost, ...prevPosts]);
  };

  return (
    <>
      <Header onLogout={onLogout} />
      <main className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-10 gap-8">
            <div className="hidden md:block md:col-span-1 lg:col-span-2">
                <LeftSidebar />
            </div>
            <div className="col-span-1 md:col-span-3 lg:col-span-5 border-x border-border-color min-h-screen">
                <CreatePost onPost={handlePost} />
                <Feed posts={posts} />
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
