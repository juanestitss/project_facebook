import { useState } from 'react';
import { usePost } from './PostContext';

const Comment = ({ comment, isReply = false }) => {
  const { addComment } = usePost();
  const [replyText, setReplyText] = useState('');
  const [showReply, setShowReply] = useState(false);

  const handleReply = () => {
    if (replyText.trim()) {
      addComment(replyText, comment.id);
      setReplyText('');
      setShowReply(false);
    }
  };

  return (
    <div className={`comment ${isReply ? 'reply' : ''}`}>
      <img src={comment.user.avatar} alt={comment.user.name} className="comment-avatar" />
      <div className="comment-content">
        <strong>{comment.user.name}</strong>
        <p>{comment.text}</p>
        {!isReply && (
          <button onClick={() => setShowReply(!showReply)} className="reply-button">
            Responder
          </button>
        )}
        {showReply && (
          <div className="reply-input">
            <input
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder="Escribe una respuesta..."
            />
            <button onClick={handleReply}>Responder</button>
          </div>
        )}
        {comment.replies && comment.replies.map(reply => (
          <Comment key={reply.id} comment={reply} isReply />
        ))}
      </div>
    </div>
  );
};

export default Comment;