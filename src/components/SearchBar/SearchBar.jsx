import { useState } from "react";

function SearchBar({ onSearch, onSort }) {
  const [searchText, setSearchText] = useState("");

  // Xử lý khi nhập tìm kiếm
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchText(value);
    onSearch(value); // báo ngược lên DiaDiem.jsx
  };

  // Xử lý sắp xếp
  const handleSort = (criteria) => {
    onSort(criteria);
  };

  return (
    <div className="uk-flex uk-flex-between uk-flex-middle uk-margin">
      {/* Ô tìm kiếm */}
      <form
        className="uk-search uk-search-default"
        onSubmit={(e) => e.preventDefault()}
      >
        <span uk-search-icon="true"></span>
        <input
          className="uk-search-input"
          type="search"
          placeholder="Tìm kiếm..."
          value={searchText}
          onChange={handleSearchChange}
        />
      </form>

      {/* Dropdown sắp xếp */}
      <div className="uk-inline">
        <button className="uk-button uk-button-default" type="button">
          Sắp xếp
        </button>
        <div uk-dropdown="mode: click">
          <ul className="uk-nav uk-dropdown-nav">
            <li>
              <button
                className="uk-button uk-button-text"
                onClick={() => handleSort("cost")}
              >
                Giá
              </button>
            </li>
            <li>
              <button
                className="uk-button uk-button-text"
                onClick={() => handleSort("likes")}
              >
                Lượt Thích
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SearchBar;
