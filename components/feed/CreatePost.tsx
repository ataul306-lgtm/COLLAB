
import React, { useState } from 'react';
import { generateIdea } from '../../services/postService';

interface CreatePostProps {
  onPost: (content: string) => void;
}

const CreatePost: React.FC<CreatePostProps> = ({ onPost }) => {
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (content.trim()) {
      onPost(content);
      setContent('');
    }
  };

  const [prompt, setPrompt] = useState('');

  const handleGenerateIdea = async () => {
    setIsGenerating(true);
    try {
      const idea = await generateIdea(prompt || 'a tweet about the future of AI');
      setContent(idea);
    } catch (error) {
      console.error('Error generating idea:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="p-4 border-b border-border-color">
      <div className="flex space-x-4">
        <img
          src="https://picsum.photos/id/237/200/200"
          alt="User avatar"
          className="w-12 h-12 rounded-full"
        />
        <div className="flex-1">
          <form onSubmit={handleSubmit}>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full bg-transparent text-text-primary placeholder-text-secondary text-xl focus:outline-none"
              rows={4}
              placeholder="What's on your mind?"
              required
            />
            <div className="flex items-center mt-4 space-x-2">
              <input
                type="text"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-primary border border-border-color rounded-full px-4 py-2 text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Enter a prompt for an idea..."
              />
              <button
                type="button"
                onClick={handleGenerateIdea}
                className="px-4 py-2 text-white bg-accent-secondary rounded-full font-semibold"
                disabled={isGenerating}
              >
                {isGenerating ? 'Generating...' : 'Generate Idea'}
              </button>
            </div>
            <div className="flex justify-end mt-2">
              <button type="submit" className="px-6 py-2 text-white bg-accent rounded-full font-bold">
                Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
