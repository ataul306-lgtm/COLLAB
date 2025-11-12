
import React, { useState } from 'react';
import type { Post as PostType } from '../../types';
import Avatar from '../ui/Avatar';
import Comment from './Comment';
import { ICONS } from '../../constants';

interface PostCardProps {
  post: PostType;
}

const PostActionButton = ({ icon, count, active }: { icon: React.ReactNode, count: number, active?: boolean }) => {
  const activeColor = 'text-pink-500';
  const inactiveColor = 'text-text-secondary';
  return (
    <button className={`flex items-center gap-2 ${inactiveColor} hover:text-pink-500 transition-colors`}>
      <span className={active ? activeColor : ''}>{icon}</span>
      <span className={active ? activeColor : ''}>{count}</span>
    </button>
  );
};


const PostCard: React.FC<PostCardProps> = ({ post }) => {
    const [likes, setLikes] = useState(post.likes);
    const [isLiked, setIsLiked] = useState(false);

    const handleLike = () => {
        if (isLiked) {
            setLikes(likes - 1);
        } else {
            setLikes(likes + 1);
        }
        setIsLiked(!isLiked);
    };

  return (
    <div className="bg-secondary border border-border-color rounded-xl p-6">
      <div className="flex gap-4">
        <Avatar src={post.user.avatarUrl} alt={post.user.name} />
        <div>
          <div className="flex items-baseline gap-2">
            <p className="font-bold text-lg text-text-primary">{post.user.name}</p>
            <p className="text-md text-text-secondary">@{post.user.username}</p>
            <span className="text-md text-text-secondary">·</span>
            <p className="text-md text-text-secondary">{post.timestamp}</p>
          </div>
          <p className="mt-2 text-text-primary whitespace-pre-wrap">{post.content}</p>
        </div>
      </div>
      <div className="flex items-center justify-around mt-4 pt-4 border-t border-border-color">
         <button onClick={handleLike} className={`flex items-center gap-2 ${isLiked ? 'text-pink-500' : 'text-text-secondary'} hover:text-pink-500 transition-colors`}>
              {ICONS.LIKE} {likes}
         </button>
         <button className="flex items-center gap-2 text-text-secondary hover:text-blue-500 transition-colors">
            {ICONS.COMMENT} {post.comments.length}
         </button>
         <button className="flex items-center gap-2 text-text-secondary hover:text-green-500 transition-colors">
            {ICONS.SHARE} Share
         </button>
      </div>
      <div className="mt-4">
        {post.comments.map(comment => <Comment key={comment.id} comment={comment} />)}
      </div>
    </div>
  );
};

export default PostCard;
