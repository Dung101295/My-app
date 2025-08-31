// src/pages/LuuTru.jsx
import { useState } from "react";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import FilterSidebar from "../components/FilterSidebar/FilterSidebar";
import SearchBar from "../components/SearchBar/SearchBar";
import CardGrid from "../components/CardGrid/CardGrid";
import Luutru from "../data/Khachsan.json";

function LuuTru() {
  // ---------------- State ----------------
  const [selectedFilters, setSelectedFilters] = useState({
    cost: [], // các nhãn giá từ sidebar
    type: [], // loại hình lưu trú
    services: [], // dịch vụ
  });
  const [searchKeyword, setSearchKeyword] = useState("");
  const [sortOption, setSortOption] = useState(null); // "cost" | "likes"

  // ---------------- Helpers ----------------
  const normalize = (s) =>
    (s ?? "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  // "500.000đ" => 500000 (an toàn với mọi ký tự không phải số)
  const moneyToNumber = (str) => {
    if (typeof str === "number") return str;
    if (!str) return 0;
    return Number(String(str).replace(/[^\d]/g, "")) || 0;
  };

  // So khớp 1 nhãn giá với 1 cost (number)
  // Hỗ trợ: "Miễn phí" | "500.000" (<=) | "500.000 - 1.000.000" | "5.000.000+"
  const matchOneRange = (cost, rangeLabel) => {
    const c = Number(cost || 0);
    const labelRaw = String(rangeLabel || "").trim();

    // (tùy chọn) hỗ trợ "Miễn phí"
    if (normalize(labelRaw).replace(/\s/g, "") === "mienphi") return c === 0;

    // Làm sạch label: bỏ dấu chấm, khoảng trắng, ký tự 'đ'/'đồng'
    const s = labelRaw
      .toLowerCase()
      .replace(/đồng|đ/g, "")
      .replace(/\./g, "")
      .replace(/\s/g, "");

    // 1) "a-b"
    const mBetween = s.match(/^(\d+)-(\d+)$/);
    if (mBetween) {
      const min = moneyToNumber(mBetween[1]);
      const max = moneyToNumber(mBetween[2]);
      return c >= min && c <= max;
    }

    // 2) "a+"
    const mPlus = s.match(/^(\d+)\+$/);
    if (mPlus) {
      const min = moneyToNumber(mPlus[1]);
      return c >= min;
    }

    // 3) "a" (mức đơn lẻ) -> coi như <= a
    const mSingle = s.match(/^(\d+)$/);
    if (mSingle) {
      const val = moneyToNumber(mSingle[1]);
      return c <= val;
    }

    return false;
  };

  // Khớp ÍT NHẤT 1 range đã chọn
  const costInRanges = (cost, ranges) => {
    const arr = Array.isArray(ranges) ? ranges : [];
    if (arr.length === 0) return true;
    return arr.some((range) => matchOneRange(cost, range));
  };

  // ---------------- Handlers ----------------
  const handleFilterChange = (filterKey, selectedOptions) => {
    const safe = Array.isArray(selectedOptions) ? selectedOptions : [];
    setSelectedFilters((prev) => ({ ...prev, [filterKey]: safe }));
  };

  const handleSearch = (keyword) =>
    setSearchKeyword((keyword ?? "").toString());

  const handleSort = (option) => setSortOption(option); // "cost" | "likes"

  // ---------------- Filtering ----------------
  let filteredData = (Array.isArray(Luutru) ? Luutru : []).filter((item) => {
    // 1) Giá (dùng field cost trong JSON)
    if (!costInRanges(item.cost, selectedFilters.cost)) return false;

    // 2) Loại hình lưu trú
    if (
      selectedFilters.type.length > 0 &&
      !selectedFilters.type.includes(item.type)
    ) {
      return false;
    }

    // 3) Dịch vụ (mảng) — chỉ cần trùng bất kỳ 1 dịch vụ
    if (selectedFilters.services.length > 0) {
      const hasAny = selectedFilters.services.some((sv) =>
        Array.isArray(item.services) ? item.services.includes(sv) : false
      );
      if (!hasAny) return false;
    }

    // 4) Search
    if (searchKeyword) {
      const haystack = normalize(
        `${item.title ?? ""} ${item.address ?? ""} ${item.address2 ?? ""} ${
          item.type ?? ""
        }`
      );
      if (!haystack.includes(normalize(searchKeyword))) return false;
    }

    return true;
  });

  // ---------------- Sorting ----------------
  if (sortOption === "cost") {
    filteredData = [...filteredData].sort(
      (a, b) => Number(a.cost || 0) - Number(b.cost || 0)
    );
  } else if (sortOption === "likes") {
    filteredData = [...filteredData].sort(
      (a, b) => Number(b.like || 0) - Number(a.like || 0)
    );
  }

  // ---------------- Filter config (Sidebar) ----------------
  const filters = [
    {
      key: "cost",
      title: "Giá",
      options: [
        "500.000đ",
        "500.000đ - 1.000.000đ",
        "1.000.000đ - 1.500.000đ",
        "1.500.000đ - 2.000.000đ",
        "2.000.000đ - 3.000.000đ",
        "3.000.000đ - 5.000.000đ",
        "5.000.000đ+",
      ],
    },
    {
      key: "type",
      title: "Loại hình lưu trú",
      options: [
        "Khách sạn 5 sao",
        "Khách sạn 4 sao",
        "Khách sạn 3 sao",
        "Khách sạn 2 sao",
        "Khách sạn 1 sao",
        "Homestay",
        "Nhà nghỉ",
        "Biệt thự",
        "Resort",
      ],
    },
    {
      key: "services",
      title: "Dịch vụ",
      options: [
        "Bao gồm ăn sáng",
        "Bãi đậu xe miễn phí",
        "Bể bơi ngoài trời",
        "Dịch vụ Spa",
        "Dịch vụ giặt ủi",
        "Minibar",
        "Phòng họp",
        "Wifi miễn phí",
        "Xe đưa đón sân bay",
      ],
    },
  ];

  // ---------------- Render ----------------
  return (
    <div className="uk-container am-thuc uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Lưu Trú"]} />
      <div className="bg-white">
        <div className="uk-grid-large" data-uk-grid>
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
          />
          <div className="uk-width-expand uk-padding-small">
            <SearchBar onSearch={handleSearch} onSort={handleSort} />
            <CardGrid
              data={filteredData}
              variant="luutru" // 👈 dùng layout riêng
              className="luutru-grid" // nếu muốn style riêng
              ctaPrimaryTo="/luu-tru/chi-tiet"
              ctaPrimaryLabel="Xem phòng"
              buildDetailLink={(item) => `/LuuTru/${item.id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LuuTru;
