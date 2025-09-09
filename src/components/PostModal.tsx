import { useEffect, useState } from "react";

type ModalSubmit = {
  title: string;
  content: string;
};

type PostModalProps = {
  mode: "create" | "edit";
  initialTitle?: string;
  initialContent?: string;
  onClose: () => void;
  onSubmit: (data: ModalSubmit) => void;
  onDelete?: () => void;
};

const PostModal = ({
  mode,
  initialTitle = "",
  initialContent = "",
  onClose,
  onSubmit,
  onDelete,
}: PostModalProps) => {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    setTitle(initialTitle);
    setContent(initialContent);
  }, [initialTitle, initialContent]);

  const isValid = title.trim().length > 0 && content.trim().length > 0;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Bài viết của bạn</h2>
          <button className="icon-button" onClick={onClose} aria-label="close">
            ✕
          </button>
        </div>
        <div className="modal-body">
          <label className="field">
            <span>
              Tiêu đề<span className="req">*</span>
            </span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setTouched(true)}
            />
          </label>
          <label className="field">
            <span>
              Nội dung<span className="req">*</span>
            </span>
            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              onBlur={() => setTouched(true)}
            />
          </label>
          {touched && !isValid && (
            <p className="error">Vui lòng nhập đủ tiêu đề và nội dung</p>
          )}
        </div>
        <div className="modal-footer">
          {mode === "edit" && (
            <button className="btn danger" onClick={onDelete}>
              Xoá
            </button>
          )}
          <div className="spacer" />
          <button className="btn" onClick={onClose}>
            Huỷ
          </button>
          <button
            className="btn primary"
            disabled={!isValid}
            onClick={() =>
              isValid &&
              onSubmit({ title: title.trim(), content: content.trim() })
            }
          >
            {mode === "create" ? "Đăng" : "Lưu"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostModal;
