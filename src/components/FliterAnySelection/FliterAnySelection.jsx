function FliterAnySelection({
  value, // { location, tourType, companyType, seats }
  locations = [],
  tourTypes = [],
  companyTypes = [],
  onChange, // (nextValueObj) => void
  onClear, // () => void
  sticky = true, // bật sticky sidebar nếu muốn
}) {
  const v = value || { location: "", tourType: "", companyType: "", seats: "" };

  const setField = (key, val) => {
    onChange?.({ ...v, [key]: val });
  };

  return (
    <div
      className="uk-card uk-card-default uk-card-body"
      {...(sticky ? { "data-uk-sticky": "offset: 100; bottom: true" } : {})}
    >
      <div className="uk-margin-small">
        <label className="uk-form-label">Địa điểm</label>
        <div className="uk-form-controls">
          <select
            className="uk-select"
            value={v.location}
            onChange={(e) => setField("location", e.target.value)}
          >
            <option value="">Tất cả</option>
            {locations.map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="uk-margin-small">
        <label className="uk-form-label">Loại tour</label>
        <div className="uk-form-controls">
          <select
            className="uk-select"
            value={v.tourType}
            onChange={(e) => setField("tourType", e.target.value)}
          >
            <option value="">Chọn loại</option>
            {tourTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="uk-margin-small">
        <label className="uk-form-label">Loại DN lữ hành</label>
        <div className="uk-form-controls">
          <select
            className="uk-select"
            value={v.companyType}
            onChange={(e) => setField("companyType", e.target.value)}
          >
            <option value="">Chọn loại</option>
            {companyTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="uk-margin-small">
        <label className="uk-form-label">Số chỗ (≥)</label>
        <div className="uk-form-controls">
          <input
            type="number"
            min="0"
            className="uk-input"
            placeholder="Ví dụ 29, 45…"
            value={v.seats}
            onChange={(e) => setField("seats", e.target.value)}
          />
        </div>
      </div>

      <button
        className="uk-button uk-button-danger uk-button-small uk-width-1-1"
        onClick={onClear}
      >
        Xóa bộ lọc
      </button>
    </div>
  );
}

export default FliterAnySelection;
