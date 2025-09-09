import type { Post } from "../pages/BlogPage";

type PostItemProps = {
  post: Post;
  onToggleLike: (id: string) => void;
  onOpenEdit: (post: Post) => void;
};

const PostItem = ({ post, onToggleLike, onOpenEdit }: PostItemProps) => {
  return (
    <div className="post-item" onClick={() => onOpenEdit(post)}>
      <div className="post-header">
        <h3 className="post-title">{post.title}</h3>
        <button
          className={`icon-button ${post.liked ? "liked" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike(post.id);
          }}
          aria-label="like"
        >
          {post.liked ? "Đã thích " : "Chưa thích "}
        </button>
      </div>
      <p className="post-content">{post.content}</p>
    </div>
  );
};

export default PostItem;
