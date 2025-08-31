import { useState } from "react";
import "./FilterSidebar.css";

function FilterSidebar({ filters, onFilterChange }) {
  const [selected, setSelected] = useState({});

  const handleChange = (filterKey, option) => {
    // 1) Tính toán dựa trên state hiện tại (không dùng updater)
    const currentOptions = selected[filterKey] || [];
    const newOptions = currentOptions.includes(option)
      ? currentOptions.filter((o) => o !== option)
      : [...currentOptions, option];

    const updated = { ...selected, [filterKey]: newOptions };

    // 2) Cập nhật state local
    setSelected(updated);

    // 3) Thông báo parent SAU khi setSelected
    // (tránh update parent trong render phase của child)
    queueMicrotask(() => onFilterChange(filterKey, newOptions));
  };
  // 🟢 Hàm reset toàn bộ filter
  const clearFilters = () => {
    setSelected({});
    // gọi onFilterChange để báo rỗng cho tất cả key
    filters.forEach((filter) => {
      onFilterChange(filter.key, []);
    });
  };
  /// render FliterSideBar
  return (
    <div className="uk-width-1-4 fliter-sidebar">
      <div className="uk-card uk-card-default uk-card-body uk-padding-medium">
        <div className="uk-flex uk-flex-between uk-flex-middle">
          <h4 className="uk-margin-remove">Bộ lọc</h4>
        </div>
        <ul className="uk-accordion" data-uk-accordion="multiple: true">
          {filters.map((filter) => (
            <li key={filter.key} className="uk-open">
              <a className="uk-accordion-title" href="#!">
                {filter.title}
              </a>
              <div className="uk-accordion-content">
                {filter.options.map((option) => (
                  <label key={option} className="uk-display-block">
                    <input
                      type="checkbox"
                      className="uk-checkbox uk-margin-small-right"
                      checked={selected[filter.key]?.includes(option) || false}
                      onChange={() => handleChange(filter.key, option)}
                    />
                    {option}
                  </label>
                ))}
              </div>
            </li>
          ))}
        </ul>
        <button
          className="uk-button uk-button-danger uk-button-small"
          onClick={clearFilters}
        >
          Xóa bộ lọc
        </button>
      </div>
    </div>
  );
}

export default FilterSidebar;
