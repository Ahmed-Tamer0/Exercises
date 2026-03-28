import { useState } from "react";

export default function LikeButton() {

  const [likes, setLikes] = useState(0);


  const handleLike = () => {
    setLikes(prev => prev + 1);
  };

  return (
    <div className="text-center mt-4">
 
      <button
        onClick={handleLike}
        className={`btn ${likes > 0 ? "btn-danger" : "btn-outline-danger"} px-4`}
      >
         Like
      </button>

      <p className="mt-2 fs-5">
        Likes: <strong>{likes}</strong>
      </p>

      {likes > 0 && (
        <p className="text-success">
           Thanks for liking!
        </p>
      )}
    </div>
  );
}