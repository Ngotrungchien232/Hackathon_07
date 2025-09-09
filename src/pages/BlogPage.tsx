import { useMemo, useState } from "react";
import "../styles/global.css";
import Header from "../components/Header";
import Stats from "../components/Stats";
import Filter from "../components/Filter";
import PostList from "../components/PostList";
import PostModal from "../components/PostModal";

export type Post = {
  id: string;
  title: string;
  content: string;
  liked: boolean;
  createdAt: number;
};

type ModalState =
  | { visible: false }
  | { visible: true; mode: "create"; post?: undefined }
  | { visible: true; mode: "edit"; post: Post };

type FilterType = "all" | "liked";

const BlogPage = () => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [filter, setFilter] = useState<FilterType>("all");
  const [modal, setModal] = useState<ModalState>({ visible: false });

  const visiblePosts = useMemo(() => {
    if (filter === "liked") {
      return posts.filter((p) => p.liked);
    }
    return posts;
  }, [filter, posts]);

  const totalLikes = useMemo(
    () => posts.filter((p) => p.liked).length,
    [posts]
  );

  const openCreate = () => setModal({ visible: true, mode: "create" });
  const openEdit = (post: Post) =>
    setModal({ visible: true, mode: "edit", post });
  const closeModal = () => setModal({ visible: false });

  const toggleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, liked: !p.liked } : p))
    );
  };

  const addPost = (title: string, content: string) => {
    const newPost: Post = {
      id: crypto.randomUUID(),
      title,
      content,
      liked: false,
      createdAt: Date.now(),
    };
    setPosts((prev) => [newPost, ...prev]);
  };

  const updatePost = (id: string, title: string, content: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, title, content } : p))
    );
  };

  const deletePost = (id: string) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  return (
    <div className="center-shell scale-85">
      <div className="stage">
        <div className="center-card blog-page">
          <Header onAddClick={openCreate} />
          <div className="top-bar">
            <Stats totalPosts={posts.length} totalLikes={totalLikes} />
            <Filter filter={filter} onChangeFilter={setFilter} />
          </div>
          <PostList
            posts={visiblePosts}
            onToggleLike={toggleLike}
            onOpenEdit={openEdit}
          />
        </div>
      </div>

      {modal.visible && modal.mode === "create" && (
        <PostModal
          mode="create"
          onClose={closeModal}
          onSubmit={({ title, content }) => {
            addPost(title, content);
            closeModal();
          }}
        />
      )}

      {modal.visible && modal.mode === "edit" && modal.post && (
        <PostModal
          mode="edit"
          initialTitle={modal.post.title}
          initialContent={modal.post.content}
          onClose={closeModal}
          onSubmit={({ title, content }) => {
            updatePost(modal.post.id, title, content);
            closeModal();
          }}
          onDelete={() => {
            deletePost(modal.post!.id);
            closeModal();
          }}
        />
      )}
    </div>
  );
};

export default BlogPage;
