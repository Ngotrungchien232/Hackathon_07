import type { Post } from "../pages/BlogPage";
import PostItem from "./PostItem";

type PostListProps = {
  posts: Post[];
  onToggleLike: (id: string) => void;
  onOpenEdit: (post: Post) => void;
};

const PostList = ({ posts, onToggleLike, onOpenEdit }: PostListProps) => {
  if (posts.length === 0) {
    return <p className="empty">Chưa có bài viết</p>;
  }

  return (
    <div className="post-list">
      {posts.map((p) => (
        <PostItem
          key={p.id}
          post={p}
          onToggleLike={onToggleLike}
          onOpenEdit={onOpenEdit}
        />
      ))}
    </div>
  );
};

export default PostList;
