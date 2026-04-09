import { useState, useEffect } from 'react';
import { usePost } from './PostContext';
import LikeButton from './LikeButton';
import Comment from './Comment';

const Post = () => {
  const { post, addComment } = usePost();
  const [commentText, setCommentText] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular carga inicial
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);
    console.log('Componente Post montado');
    return () => clearTimeout(timer);
  }, []);

  const handleComment = () => {
    if (commentText.trim()) {
      addComment(commentText);
      setCommentText('');
    }
  };

  const handleShare = () => {
    console.log('Post compartido');
    alert('Post compartido!');
  };

  if (loading) return <div>Cargando...</div>;

  return (
    <div className="post">
      <div className="post-header">
        <img src={post.user.avatar} alt={post.user.name} className="user-avatar" />
        <h3>{post.user.name}</h3>
      </div>
      <p className="post-text">{post.text}</p>
      {post.image && <img src={post.image} alt="Post" className="post-image" />}
      <div className="post-stats">
        <span>👍 {post.likes} likes</span>
      </div>
      <div className="post-actions">
        <LikeButton />
        <button onClick={() => {}} className="comment-button">💬 Comentar</button>
        <button onClick={handleShare} className="share-button">🔗 Compartir</button>
      </div>
      <div className="comments-section">
        <div className="add-comment">
          <input
            type="text"
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="Escribe un comentario..."
          />
          <button onClick={handleComment}>Comentar</button>
        </div>
        {post.comments.map(comment => (
          <Comment key={comment.id} comment={comment} />
        ))}
      </div>
    </div>
  );
};

export default Post;