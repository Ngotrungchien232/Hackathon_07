type FilterType = "all" | "liked";

type FilterProps = {
  filter: FilterType;
  onChangeFilter: (f: FilterType) => void;
};

const Filter = ({ filter, onChangeFilter }: FilterProps) => {
  return (
    <div className="filter">
      <span className="label">Lọc theo:</span>
      <select
        className="select"
        value={filter}
        onChange={(e) => onChangeFilter(e.target.value as FilterType)}
      >
        <option value="all">Tất cả bài viết</option>
        <option value="liked">Bài viết yêu thích</option>
      </select>
    </div>
  );
};

export default Filter;
