
import type { Post, User } from '../types';

// This is a mock API key. In a real application, this would be stored in a secure environment variable.
const API_KEY = import.meta.env.VITE_API_KEY;

let genAI;

const initializeGenAI = async () => {
  if (!genAI) {
    const { GoogleGenerativeAI } = await import('@google/genai');
    genAI = new GoogleGenerativeAI(API_KEY);
  }
};

const mockUser: User = {
    name: 'Current User',
    username: 'currentuser',
    avatarUrl: 'https://picsum.photos/id/237/200/200',
};

let posts: Post[] = [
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

export const getPosts = async (): Promise<Post[]> => {
  return new Promise(resolve => {
    setTimeout(() => resolve([...posts]), 500);
  });
};

export const createPost = async ({ content }: { content: string }): Promise<Post> => {
  return new Promise(resolve => {
    const newPost: Post = {
      id: `${Date.now()}`,
      user: mockUser,
      content,
      timestamp: 'Just now',
      likes: 0,
      comments: [],
    };
    posts = [newPost, ...posts];
    setTimeout(() => resolve(newPost), 500);
  });
};

export const generateIdea = async (prompt: string): Promise<string> => {
  await initializeGenAI();
  const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
  const result = await model.generateContent(prompt);
  const response = await result.response;
  return response.text();
};
