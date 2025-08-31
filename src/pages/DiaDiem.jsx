import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import FilterSidebar from "../components/FilterSidebar/FilterSidebar";
import SearchBar from "../components/SearchBar/SearchBar";
import CardGrid from "../components/CardGrid/CardGrid";
import places from "../data/places.json";

function DiaDiem() {
  const [searchParams] = useSearchParams();

  const [selectedFilters, setSelectedFilters] = useState({
    route: [],
    cost: [],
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

  // Lọc theo khoảng giá
  const checkCostMatch = (placeCost, selectedCostFilters) => {
    const c = Number(placeCost || 0);
    for (let range of selectedCostFilters) {
      if (range === "Miễn phí" && c === 0) return true;
      if (range === "0-500k" && c > 0 && c <= 500000) return true;
      if (range === "500k-1tr" && c > 500000 && c <= 1000000) return true;
    }
    return false;
  };

  // Lọc dữ liệu
  let filteredData = places.filter((place) => {
    let ok = true;

    if (selectedFilters.route.length > 0) {
      ok = ok && selectedFilters.route.includes(place.route);
    }
    if (selectedFilters.cost.length > 0) {
      ok = ok && checkCostMatch(place.cost, selectedFilters.cost);
    }
    if (selectedFilters.type.length > 0) {
      ok = ok && selectedFilters.type.includes(place.type);
    }

    if (searchKeyword) {
      const haystack = normalize(
        `${place.title ?? ""} ${place.address ?? ""} ${place.type ?? ""}`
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
      key: "route",
      title: "Tuyến đường",
      options: ["Nội ô", "Ngoại ô", "Ven biển"],
    },
    {
      key: "cost",
      title: "Chi phí",
      options: ["Miễn phí", "0-500k", "500k-1tr"],
    },
    {
      key: "type",
      title: "Loại hình du lịch",
      options: [
        "Sinh thái",
        "Văn hoá",
        "Tâm Linh",
        "Làng Nghề",
        "Lịch Sử",
        "Kiến Trúc",
        "Nghỉ dưỡng",
      ],
    },
  ];

  return (
    <div className="uk-container dia-diem uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Địa điểm"]} />
      <div className="bg-white">
        <div className="uk-grid-large" uk-grid="true">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          <div className="uk-width-expand uk-padding-small">
            <SearchBar onSearch={handleSearch} onSort={handleSort} />
            {/* <CardGrid data={filteredData} /> */}
            <CardGrid
              data={filteredData}
              buildDetailLink={(item) => `/dia-diem/${item.id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default DiaDiem;
