import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import FilterSidebar from "../components/FilterSidebar/FilterSidebar";
import SearchBar from "../components/SearchBar/SearchBar";
import CardGridContent from "../components/CardGridContent/CardGridContent";
import Musam from "../data/Muasam.json";

function MuaSam() {
  const [searchParams] = useSearchParams();

  const [selectedFilters, setSelectedFilters] = useState({
    route: [],
    type: [],
  });
  const [searchKeyword, setSearchKeyword] = useState("");
  const [sortOption, setSortOption] = useState(null);

  // Đọc param type từ URL (?type=...)
  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam) {
      setSelectedFilters((prev) => ({ ...prev, type: [typeParam] }));
    }
  }, [searchParams]);

  // Cập nhật filters
  const handleFilterChange = (filterKey, selectedOptions) => {
    setSelectedFilters((prev) => ({ ...prev, [filterKey]: selectedOptions }));
  };

  // Nhận từ SearchBar
  const handleSearch = (keyword) =>
    setSearchKeyword((keyword ?? "").toString());
  const handleSort = (option) => setSortOption(option); // "cost" hoặc "likes"

  // Normalize bỏ dấu tiếng Việt
  const normalize = (s) =>
    (s ?? "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  // Lọc dữ liệu
  let filteredData = Musam.filter((muasam) => {
    let ok = true;

    if (selectedFilters.route.length > 0) {
      ok = ok && selectedFilters.route.includes(muasam.route);
    }
    if (selectedFilters.type.length > 0) {
      ok = ok && selectedFilters.type.includes(muasam.type);
    }

    if (searchKeyword) {
      const haystack = normalize(
        `${muasam.title ?? ""} ${muasam.address ?? ""} ${muasam.type ?? ""}`
      );
      ok = ok && haystack.includes(normalize(searchKeyword));
    }

    return ok;
  });

  // Sắp xếp
  if (sortOption === "cost") {
    filteredData = [...filteredData].sort((a, b) => a.cost - b.cost);
  } else if (sortOption === "likes") {
    filteredData = [...filteredData].sort((a, b) => b.like - a.like);
  }

  // Cấu hình filters
  const filters = [
    {
      key: "type",
      title: "Loai Mua Sắm",
      options: [
        "Chợ đêm",
        "Quần áo trẻ em",
        "Siêu thị Mini",
        "Thời trang nam",
        "Thời trang nữ",
        "Trung tâm thương mại",
        "Điện tử",
        "điện máy",
        "Đá quý",
        "Đặc sản",
        "Đồ công nghệ",
        "Đồ lưu niệm",
      ],
    },
  ];

  return (
    <div className="uk-container mua-sam uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Mua Sắm"]} />
      <div className="bg-white">
        <div className="uk-grid-large" uk-grid="true">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          <div className="uk-width-expand uk-padding-small">
            <SearchBar onSearch={handleSearch} onSort={handleSort} />
            <CardGridContent
              data={filteredData}
              buildDetailLink={(it) => `/chi-tiet/muasam/${it.id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MuaSam;
