import { usePost } from './PostContext';

const LikeButton = () => {
  const { likePost } = usePost();

  return (
    <button onClick={likePost} className="like-button">
      ❤️ Like
    </button>
  );
};

export default LikeButton;