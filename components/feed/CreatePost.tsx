
import React, { useState } from 'react';
import Avatar from '../ui/Avatar';
import Button from '../ui/Button';
import { generatePostIdea } from '../../services/geminiService';
import { ICONS } from '../../constants';
import type { Post, User } from '../../types';

interface CreatePostProps {
  onNewPost: (post: Post) => void;
  currentUser: User;
}

const CreatePost: React.FC<CreatePostProps> = ({ onNewPost, currentUser }) => {
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      const newPost: Post = {
        id: new Date().toISOString(),
        user: currentUser,
        content: content,
        timestamp: 'Just now',
        likes: 0,
        comments: [],
      };
      onNewPost(newPost);
      setContent('');
    }
  };

  const handleGenerateIdea = async () => {
    setIsGenerating(true);
    const idea = await generatePostIdea();
    setContent(idea);
    setIsGenerating(false);
  };

  return (
    <div className="bg-secondary border border-border-color rounded-xl p-4 mb-6">
      <form onSubmit={handleSubmit}>
        <div className="flex gap-4">
          <Avatar src={currentUser.avatarUrl} alt={currentUser.name} />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full bg-primary text-text-primary rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-accent border border-border-color resize-none"
            placeholder="What's on your mind?"
            rows={3}
          />
        </div>
        <div className="flex justify-end items-center mt-4 gap-2">
           <Button type="button" variant="secondary" onClick={handleGenerateIdea} disabled={isGenerating}>
                {isGenerating ? 'Generating...' : (
                    <>
                        {ICONS.SPARKLES}
                        Generate Idea
                    </>
                )}
           </Button>
          <Button type="submit" disabled={!content.trim()}>Post</Button>
        </div>
      </form>
    </div>
  );
};

export default CreatePost;
