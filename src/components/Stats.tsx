type StatsProps = {
  totalPosts: number;
  totalLikes: number;
};

const Stats = ({ totalPosts, totalLikes }: StatsProps) => {
  return (
    <div className="stats">
      <div className="stat">
        <div className="stat-number">{totalPosts}</div>
        <div className="stat-label">Bài viết</div>
      </div>
      <div className="stat">
        <div className="stat-number">{totalLikes}</div>
        <div className="stat-label">Lượt thích</div>
      </div>
    </div>
  );
};

export default Stats;
