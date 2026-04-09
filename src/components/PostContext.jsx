import { createContext, useContext, useState } from 'react';

const PostContext = createContext();

export const usePost = () => useContext(PostContext);

export const PostProvider = ({ children }) => {
  const [post, setPost] = useState({
    id: 1,
    user: {
      name: 'Juan Pérez',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=50&h=50&fit=crop&crop=face'
    },
    text: 'Este es un post de ejemplo en Facebook.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
    likes: 0,
    comments: []
  });

  const likePost = () => {
    setPost(prev => ({ ...prev, likes: prev.likes + 1 }));
  };

  const addComment = (text, parentId = null) => {
    const newComment = {
      id: Date.now(),
      text,
      user: { name: 'Usuario Anónimo', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=30&h=30&fit=crop&crop=face' },
      replies: []
    };
    setPost(prev => {
      if (parentId) {
        const addReply = (comments) => comments.map(c => 
          c.id === parentId ? { ...c, replies: [...c.replies, newComment] } : { ...c, replies: addReply(c.replies) }
        );
        return { ...prev, comments: addReply(prev.comments) };
      } else {
        return { ...prev, comments: [...prev.comments, newComment] };
      }
    });
  };

  return (
    <PostContext.Provider value={{ post, likePost, addComment }}>
      {children}
    </PostContext.Provider>
  );
};