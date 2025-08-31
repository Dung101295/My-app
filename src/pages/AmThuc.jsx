import { useState } from "react";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import FilterSidebar from "../components/FilterSidebar/FilterSidebar";
import SearchBar from "../components/SearchBar/SearchBar";
import CardGrid from "../components/CardGrid/CardGrid";
import foods from "../data/Amthuc.json";

function AmThuc() {
  const [selectedFilters, setSelectedFilters] = useState({
    cost: [],
    type: [],
    dishType: [],
    suitableFor: [],
    services: [],
  });
  const [searchKeyword, setSearchKeyword] = useState("");
  const [sortOption, setSortOption] = useState(null); // "cost" | "likes"

  // ---------- Helpers ----------

  // Bỏ dấu để search “không dấu”
  const normalize = (s) =>
    (s ?? "")
      .toString()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

  // Chuyển "500.000" -> 500000 (number)
  const moneyToNumber = (str) => {
    if (typeof str === "number") return str;
    if (!str) return 0;
    const onlyDigits = str.replace(/[^\d]/g, ""); // bỏ dấu chấm/ký tự
    return Number(onlyDigits || 0);
  };

  // Kiểm tra 1 cost có nằm trong 1 option “khoảng” (ví dụ: "0-100.000", "500.000+", "Miễn phí", "100.000")
  const matchOneRange = (cost, rangeLabel) => {
    const c = Number(cost || 0);
    const label = (rangeLabel || "").trim();

    if (/^miễn phí$/i.test(label)) return c === 0;

    // “a-b” (VD: "100.000-500.000")
    const between = label.match(
      /^(\d{1,3}(\.\d{3})*)\s*-\s*(\d{1,3}(\.\d{3})*)$/
    );
    if (between) {
      const min = moneyToNumber(between[1]);
      const max = moneyToNumber(between[3]);
      return c >= min && c <= max;
    }

    // “a+” (VD: "500.000+")
    const plus = label.match(/^(\d{1,3}(\.\d{3})*)\s*\+$/);
    if (plus) {
      const min = moneyToNumber(plus[1]);
      return c >= min;
    }

    // Chỉ 1 số (VD: "100.000") → coi như “đến đúng mức đó” (hoặc bạn muốn coi là “<=”)
    const single = label.match(/^(\d{1,3}(\.\d{3})*)$/);
    if (single) {
      const val = moneyToNumber(single[1]);
      // bạn có thể đổi logic này: c === val hoặc c <= val tùy nhu cầu
      return c <= val;
    }

    return false;
  };

  // Một item pass nếu nó match ÍT NHẤT 1 khoảng trong danh sách đã chọn
  const costInRanges = (cost, ranges) => {
    if (!ranges || ranges.length === 0) return true;
    return ranges.some((range) => matchOneRange(cost, range));
  };

  // ---------- Handlers ----------

  const handleFilterChange = (filterKey, selectedOptions) => {
    setSelectedFilters((prev) => ({ ...prev, [filterKey]: selectedOptions }));
  };

  const handleSearch = (keyword) =>
    setSearchKeyword((keyword ?? "").toString());
  const handleSort = (option) => setSortOption(option); // "cost" | "likes"

  // ---------- Filtering ----------

  let filteredData = foods.filter((item) => {
    // cost
    if (!costInRanges(item.cost, selectedFilters.cost)) return false;

    // type
    if (
      selectedFilters.type.length > 0 &&
      !selectedFilters.type.includes(item.type)
    ) {
      return false;
    }

    // dishType
    if (
      selectedFilters.dishType.length > 0 &&
      !selectedFilters.dishType.includes(item.dishType)
    ) {
      return false;
    }

    // suitableFor
    if (
      selectedFilters.suitableFor.length > 0 &&
      !selectedFilters.suitableFor.includes(item.suitableFor)
    ) {
      return false;
    }

    // services (array): chỉ cần trùng bất kỳ 1 dịch vụ được chọn
    if (selectedFilters.services.length > 0) {
      const hasAnyService = selectedFilters.services.some((sv) =>
        item.services?.includes(sv)
      );
      if (!hasAnyService) return false;
    }

    // search
    if (searchKeyword) {
      const haystack = normalize(
        `${item.title ?? ""} ${item.address ?? ""} ${item.type ?? ""} ${
          item.dishType ?? ""
        }`
      );
      if (!haystack.includes(normalize(searchKeyword))) return false;
    }

    return true;
  });

  // ---------- Sorting ----------

  if (sortOption === "cost") {
    filteredData = [...filteredData].sort(
      (a, b) => Number(a.cost || 0) - Number(b.cost || 0)
    );
  } else if (sortOption === "likes") {
    // Nếu có dùng like, đổi `like` -> số trong JSON; nếu không dùng, bỏ case này.
    filteredData = [...filteredData].sort(
      (a, b) => Number(b.like || 0) - Number(a.like || 0)
    );
  }

  // ---------- Filter config (Sidebar) ----------
  // Bạn có thể chỉnh lại options cho đúng domain thực tế của dữ liệu
  const filters = [
    {
      key: "cost",
      title: "Giá",
      // Hỗ trợ đủ format: đơn giá, khoảng, hoặc +
      options: [
        "Miễn phí",
        "0-100.000",
        "100.000-200.000",
        "200.000-300.000",
        "300.000-500.000",
        "500.000+",
      ],
    },
    {
      key: "type",
      title: "Loại ẩm thực",
      options: [
        "Ẩm thực Việt Nam",
        "Ẩm thực địa phương",
        "Ẩm thực quốc tế",
        "Ẩm thực chay",
        "Đồ uống",
        "Hải sản",
        "Ẩm thực nướng",
        "Bánh ngọt",
      ],
    },
    {
      key: "dishType",
      title: "Loại món ăn",
      options: [
        "Món chính",
        "Ăn vặt",
        "Nước uống",
        "Món chay",
        "BBQ",
        "Hải sản",
        "Tráng miệng",
      ],
    },
    {
      key: "suitableFor",
      title: "Phù hợp",
      options: ["Gia đình", "Nhóm bạn", "Cặp đôi", "Người ăn chay"],
    },
    {
      key: "services",
      title: "Dịch vụ",
      options: [
        "Wifi miễn phí",
        "Bãi giữ xe",
        "Phòng máy lạnh",
        "Giao hàng",
        "Mang về",
        "Không gian ngoài trời",
        "Âm nhạc acoustic",
        "Phòng VIP",
        "Thanh toán thẻ",
        "Không gian yên tĩnh",
        "Đặt tiệc sinh nhật",
      ],
    },
  ];

  return (
    <div className="uk-container am-thuc uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Ẩm thực"]} />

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
              buildDetailLink={(it) => `/chi-tiet/amthuc/${it.id}`}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default AmThuc;
