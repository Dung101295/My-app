import { useMemo, useState } from "react";
import Breadcrumb from "../components/Breadcrumb/Breadcrumb";
import CardGrid from "../components/CardGrid/CardGrid";
import FliterAnySelection from "../components/FliterAnySelection/FliterAnySelection";
import data from "../data/Luhanh.json";

const normalize = (s) =>
  (s ?? "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

export default function Luhanh() {
  const [filters, setFilters] = useState({
    location: "",
    tourType: "",
    companyType: "",
    seats: "",
  });
  const [keyword, setKeyword] = useState("");
  const [sort, setSort] = useState("rating"); // rating | name

  // Options cho dropdown
  const locations = useMemo(
    () => Array.from(new Set(data.map((d) => d.location))).sort(),
    []
  );
  const tourTypes = useMemo(
    () => Array.from(new Set(data.map((d) => d.tourType))).sort(),
    []
  );
  const companyTypes = useMemo(
    () => Array.from(new Set(data.map((d) => d.companyType))).sort(),
    []
  );

  // Lọc + sắp xếp
  const filtered = useMemo(() => {
    let list = data.filter((it) => {
      if (filters.location && it.location !== filters.location) return false;
      if (filters.tourType && it.tourType !== filters.tourType) return false;
      if (filters.companyType && it.companyType !== filters.companyType)
        return false;
      if (filters.seats) {
        const need = Number(filters.seats) || 0;
        if ((it.seats || 0) < need) return false;
      }
      if (keyword) {
        const hay = normalize(
          `${it.name} ${it.address} ${it.email} ${it.website}`
        );
        if (!hay.includes(normalize(keyword))) return false;
      }
      return true;
    });

    if (sort === "rating") {
      list = list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sort === "name") {
      list = list.sort((a, b) => a.name.localeCompare(b.name, "vi"));
    }
    return list;
  }, [filters, keyword, sort]);

  const clearFilters = () =>
    setFilters({ location: "", tourType: "", companyType: "", seats: "" });

  return (
    <div className="uk-container uk-padding-small">
      <Breadcrumb items={["Trang chủ", "Lữ hành"]} />

      <div className="uk-grid-large" data-uk-grid>
        {/* LEFT: Filter */}
        <div className="uk-width-1-4@m">
          <FliterAnySelection
            value={filters}
            locations={locations}
            tourTypes={tourTypes}
            companyTypes={companyTypes}
            onChange={setFilters}
            onClear={clearFilters}
            sticky
          />
        </div>

        {/* RIGHT: Search + Sort + List */}
        <div className="uk-width-expand@m">
          <div className="uk-flex uk-flex-middle uk-flex-between uk-margin-small">
            <input
              className="uk-input uk-width-1-2"
              placeholder="Tìm kiếm..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
            />
            <select
              className="uk-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="rating">Sắp xếp: Điểm đánh giá</option>
              <option value="name">Sắp xếp: Tên A→Z</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="uk-padding uk-text-center uk-text-muted uk-background-muted uk-border-rounded">
              Không tìm thấy đơn vị lữ hành phù hợp.
            </div>
          ) : (
            <CardGrid
              data={filtered}
              variant="luhanh"
              className="uk-margin-top"
              columnsClass=""
              dataGrid={false}
              buildDetailLink={(item) => `/LuHanh/${item.id}`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
