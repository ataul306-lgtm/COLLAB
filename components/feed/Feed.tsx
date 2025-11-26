
import React from 'react';
import type { Post } from '../../types';
import PostList from './PostList';

interface FeedProps {
  posts: Post[];
}

const Feed: React.FC<FeedProps> = ({ posts }) => {
  return (
    <div>
      <PostList posts={posts} />
    </div>
  );
};

export default Feed;
