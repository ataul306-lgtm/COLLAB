
import React, { useState, useCallback } from 'react';
import type { Post, User } from '../../types';
import PostCard from './PostCard';
import CreatePost from './CreatePost';

const mockUser: User = {
    name: 'You',
    username: 'currentuser',
    avatarUrl: 'https://picsum.photos/id/237/200/200',
};

const initialPosts: Post[] = [
  {
    id: '1',
    user: { name: 'Sarah Mayer', username: 'sarahm', avatarUrl: 'https://picsum.photos/id/1027/200/200' },
    content: 'Just deployed a new feature using React Server Components! The performance gains are incredible. #webdev #react',
    timestamp: '2h ago',
    likes: 128,
    comments: [
      { id: 'c1', user: { name: 'John Doe', username: 'johnd', avatarUrl: 'https://picsum.photos/id/1005/200/200' }, text: 'That is awesome! Can\'t wait to try it out.', timestamp: '1h ago' },
    ],
  },
  {
    id: '2',
    user: { name: 'Design Weekly', username: 'designweekly', avatarUrl: 'https://picsum.photos/id/1011/200/200' },
    content: 'Our latest issue is out! We explore the rise of dark mode in UI design and its psychological impact on users. Link in bio! 🌙\n\nwww.designweekly.com/latest',
    timestamp: '5h ago',
    likes: 542,
    comments: [
        { id: 'c2', user: { name: 'Jane Smith', username: 'janes', avatarUrl: 'https://picsum.photos/id/1012/200/200' }, text: 'Love dark mode! Reading now.', timestamp: '4h ago' },
        { id: 'c3', user: { name: 'Alex Johnson', username: 'alexj', avatarUrl: 'https://picsum.photos/id/1025/200/200' }, text: 'Great article, very insightful!', timestamp: '3h ago' },
    ],
  },
];

const Feed: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(initialPosts);

  const handleNewPost = useCallback((post: Post) => {
    setPosts(prevPosts => [post, ...prevPosts]);
  }, []);

  return (
    <div className="w-full max-w-2xl mx-auto py-6">
      <CreatePost onNewPost={handleNewPost} currentUser={mockUser}/>
      <div className="space-y-6">
        {posts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
