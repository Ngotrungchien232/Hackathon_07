type HeaderProps = {
  onAddClick: () => void;
};

const Header = ({ onAddClick }: HeaderProps) => {
  return (
    <header className="header">
      <div className="container">
        <h1 className="title">Blog cá nhân</h1>
        <button className="btn primary" onClick={onAddClick}>
          Thêm bài viết
        </button>
      </div>
    </header>
  );
};

export default Header;
