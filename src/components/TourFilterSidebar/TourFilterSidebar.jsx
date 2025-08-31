import { useEffect, useMemo, useState } from "react";
import "./TourFilterSidebar.css";

const fmt = (n) =>
  (Number(n) || 0).toLocaleString("vi-VN", { maximumFractionDigits: 0 }) +
  " đ";

/**
 * props:
 * - tours: mảng tour để lấy min/max giá, ngày, loại tour...
 * - onChange(filters) -> báo về page: {priceMin, priceMax, days, type, avail: 'any'|'available'|'full', date, origin}
 */
export default function TourFilterSidebar({ tours = [], onChange }) {
  // derive range từ data
  const { minPrice, maxPrice, maxDays, types } = useMemo(() => {
    let minP = Infinity,
      maxP = 0,
      maxD = 0;
    const tps = new Set();
    for (const t of tours) {
      const p = Number(t.price || 0);
      const d = Number(t.days || 0);
      if (!isNaN(p)) {
        minP = Math.min(minP, p);
        maxP = Math.max(maxP, p);
      }
      if (!isNaN(d)) maxD = Math.max(maxD, d);
      if (t.type) tps.add(t.type);
    }
    if (minP === Infinity) minP = 0;
    return {
      minPrice: minP,
      maxPrice: maxP,
      maxDays: Math.max(maxD, 1),
      types: Array.from(tps),
    };
  }, [tours]);

  const [origin, setOrigin] = useState("Tỉnh Đồng Tháp"); // demo
  const [date, setDate] = useState("");
  const [priceMin, setPriceMin] = useState(minPrice);
  const [priceMax, setPriceMax] = useState(maxPrice);
  const [days, setDays] = useState(maxDays);
  const [type, setType] = useState("");
  const [checkAvailable, setCheckAvailable] = useState(false);
  const [checkFull, setCheckFull] = useState(false);

  // cập nhật khi data thay đổi
  useEffect(() => {
    setPriceMin(minPrice);
    setPriceMax(maxPrice);
    setDays(maxDays);
  }, [minPrice, maxPrice, maxDays]);

  // báo về page
  useEffect(() => {
    const avail =
      checkAvailable && !checkFull
        ? "available"
        : !checkAvailable && checkFull
        ? "full"
        : "any";
    onChange?.({ origin, date, priceMin, priceMax, days, type, avail });
  }, [
    origin,
    date,
    priceMin,
    priceMax,
    days,
    type,
    checkAvailable,
    checkFull,
    onChange,
  ]);

  // giữ cho 2 slider không vượt nhau
  const handleMin = (v) => setPriceMin(Math.min(Number(v), priceMax));
  const handleMax = (v) => setPriceMax(Math.max(Number(v), priceMin));

  const reset = () => {
    setOrigin("Tỉnh Đồng Tháp");
    setDate("");
    setPriceMin(minPrice);
    setPriceMax(maxPrice);
    setDays(maxDays);
    setType("");
    setCheckAvailable(false);
    setCheckFull(false);
  };

  return (
    <div className="uk-card uk-card-default uk-card-body lh-filter">
      <div className="uk-margin-small">
        <div className="uk-text-bold uk-text-uppercase">Nơi khởi hành</div>
        <select
          className="uk-select"
          value={origin}
          onChange={(e) => setOrigin(e.target.value)}
        >
          <option>Tỉnh Đồng Tháp</option>
          <option>Cần Thơ</option>
          <option>TP. Hồ Chí Minh</option>
        </select>
      </div>

      <div className="uk-margin-small">
        <div className="uk-text-bold uk-text-uppercase">Ngày khởi hành</div>
        <input
          className="uk-input"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>

      <div className="uk-margin-small">
        <div className="uk-text-bold uk-text-uppercase">Khoảng giá</div>
        <div className="range-row">
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            step={10000}
            value={priceMin}
            onChange={(e) => handleMin(e.target.value)}
          />
          <input
            type="range"
            min={minPrice}
            max={maxPrice}
            step={10000}
            value={priceMax}
            onChange={(e) => handleMax(e.target.value)}
          />
        </div>
        <div className="uk-text-meta">{fmt(priceMin)} – {fmt(priceMax)}</div>
      </div>

      <div className="uk-margin-small">
        <div className="uk-text-bold uk-text-uppercase">Số ngày</div>
        <input
          type="range"
          className="uk-range"
          min={1}
          max={Math.max(maxDays, 1)}
          step={1}
          value={days}
          onChange={(e) => setDays(Number(e.target.value))}
        />
        <div className="uk-text-meta">{days} Ngày</div>
      </div>

      <div className="uk-margin-small">
        <div className="uk-text-bold uk-text-uppercase">Loại tour</div>
        <select
          className="uk-select"
          value={type}
          onChange={(e) => setType(e.target.value)}
        >
          <option value="">Chọn loại</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>

      <div className="uk-margin-small">
        <div className="uk-text-bold uk-text-uppercase">Số chỗ còn nhận</div>
        <label className="uk-display-block">
          <input
            className="uk-checkbox uk-margin-small-right"
            type="checkbox"
            checked={checkAvailable}
            onChange={(e) => setCheckAvailable(e.target.checked)}
          />
          Còn chỗ
        </label>
        <label className="uk-display-block">
          <input
            className="uk-checkbox uk-margin-small-right"
            type="checkbox"
            checked={checkFull}
            onChange={(e) => setCheckFull(e.target.checked)}
          />
          Hết chỗ
        </label>
      </div>

      <button className="uk-button uk-button-default uk-button-small" onClick={reset}>
        Xóa bộ lọc
      </button>
    </div>
  );
}