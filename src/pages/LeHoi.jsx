import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import FilterSidebar from "../components/FilterSidebar/FilterSidebar";
import SearchBar from "../components/SearchBar/SearchBar";
import CardGridContent from "../components/CardGridContent/CardGridContent";
import festivals from "../data/Lehoi.json";

/**
 * LeHoi.jsx (bản hoàn chỉnh theo mẫu DiaDiem.jsx)
 * \- Breadcrumb → FilterSidebar → SearchBar → CardGrid
 * \- Filters: type, monthRange (Tháng 1-4 | 5-8 | 9-12)
 * \- Search: title + description (normalize tiếng Việt)
 * \- Sort: startDate (từ time), createdAt (ngày viết bài)
 * \- Định dạng ngày được dùng: dd/mm/yyyy hoặc "dd/mm/yyyy - dd/mm/yyyy"
 */

// ---- Utils ----
const normalize = (s) =>
  (s ?? "").toString().normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();

// parse "dd/mm/yyyy" -> timestamp
const parseDate = (str) => {
  if (!str) return null;
  const [dd, mm, yyyy] = str.split("/").map((x) => parseInt(x, 10));
  if (!yyyy || !mm) return null;
  const d = dd || 1;
  const date = new Date(yyyy, (mm || 1) - 1, d);
  return isNaN(date.getTime()) ? null : date.getTime();
};

// parse "dd/mm/yyyy - dd/mm/yyyy" hoặc "dd/mm/yyyy"
const parseRange = (timeStr) => {
  if (!timeStr) return { start: null, end: null };
  const parts = timeStr.split("-").map((s) => s.trim());
  if (parts.length === 2) {
    return { start: parseDate(parts[0]), end: parseDate(parts[1]) };
  }
  const v = parseDate(timeStr.trim());
  return { start: v, end: v };
};

// Lấy tháng (1-12) từ mốc bắt đầu của time
const getMonthFromTime = (timeStr) => {
  if (!timeStr) return null;
  const startStr = timeStr.split("-")[0].trim();
  const [, mm] = startStr.split("/").map((x) => parseInt(x, 10));
  return mm || null;
};

// Kiểm tra tháng có thuộc 1 trong các khoảng được chọn không
const matchesMonthRanges = (month, ranges) => {
  if (!month || !Array.isArray(ranges) || ranges.length === 0) return true;
  return ranges.some((range) => {
    if (range === "Tháng 1 - 4") return month >= 1 && month <= 4;
    if (range === "Tháng 5 - 8") return month >= 5 && month <= 8;
    if (range === "Tháng 9 - 12") return month >= 9 && month <= 12;
    return true;
  });
};

function LeHoi() {
  const [searchParams] = useSearchParams();

  const [selectedFilters, setSelectedFilters] = useState({
    type: [],
    monthRange: [],
  });
  const [searchKeyword, setSearchKeyword] = useState("");
  const [sortOption, setSortOption] = useState(null); // "startDate" | "createdAt"

  // Đọc param type từ URL (?type=...)
  useEffect(() => {
    const typeParam = searchParams.get("type");
    if (typeParam) {
      setSelectedFilters((prev) => ({ ...prev, type: [typeParam] }));
    }
  }, [searchParams]);

  // Cập nhật filters từ FilterSidebar
  const handleFilterChange = (filterKey, selectedOptions) => {
    setSelectedFilters((prev) => ({ ...prev, [filterKey]: selectedOptions }));
  };

  // Nhận từ SearchBar
  const handleSearch = (keyword) =>
    setSearchKeyword((keyword ?? "").toString());
  const handleSort = (option) => setSortOption(option); // "startDate" | "createdAt"

  // Cấu hình filters (giống DiaDiem.jsx)
  const filters = [
    {
      key: "type",
      title: "Phân loại",
      options: ["lễ hội", "sự kiện", "lễ hội & sự kiện"],
    },
    {
      key: "monthRange",
      title: "Thời gian trong năm",
      options: ["Tháng 1 - 4", "Tháng 5 - 8", "Tháng 9 - 12"],
    },
  ];

  // Lọc dữ liệu
  let filteredData = (festivals || []).filter((item) => {
    let ok = true;

    // Lọc type
    if (selectedFilters.type.length > 0) {
      ok = ok && selectedFilters.type.includes(item.type);
    }

    // Lọc theo tháng bắt đầu
    if (ok && selectedFilters.monthRange.length > 0) {
      const month = getMonthFromTime(item.time);
      ok = ok && matchesMonthRanges(month, selectedFilters.monthRange);
    }

    // Tìm kiếm theo title + description
    if (ok && searchKeyword) {
      const haystack = normalize(
        `${item.title ?? ""} ${item.description ?? ""} ${item.type ?? ""}`
      );
      ok = ok && haystack.includes(normalize(searchKeyword));
    }

    return ok;
  });

  // Sắp xếp
  if (sortOption === "startDate") {
    filteredData = [...filteredData].sort((a, b) => {
      const aStart = parseRange(a.time).start || 0;
      const bStart = parseRange(b.time).start || 0;
      return bStart - aStart; // mới → cũ
    });
  } else if (sortOption === "createdAt") {
    filteredData = [...filteredData].sort((a, b) => {
      const aC = parseDate(a.createdAt) || 0;
      const bC = parseDate(b.createdAt) || 0;
      return bC - aC; // mới → cũ
    });
  }

  return (
    <div className="uk-container uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Lễ hội & Sự kiện"]} />
      <div className="bg-white">
        <div className="uk-grid-large" uk-grid="true">
          <FilterSidebar
            filters={filters}
            onFilterChange={handleFilterChange}
          />

          <div className="uk-width-expand uk-padding-small">
            <SearchBar
              onSearch={handleSearch}
              onSort={(opt) => {
                if (opt === "cost") return handleSort("startDate");
                if (opt === "likes") return handleSort("createdAt");
                handleSort(opt);
              }}
            />
            <CardGridContent
              data={filteredData}
              buildDetailLink={(it) => `/bai-viet/lehoi/${it.id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeHoi;
