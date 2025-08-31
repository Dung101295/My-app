function FilterSelect({ label, options, onChange }) {
  return (
    <div className="uk-margin-small uk-form-controls">
      <label className="uk-form-label">{label}</label>
      <div className="uk-form-controls">
        <select
          className="uk-select"
          onChange={(e) => onChange && onChange(e.target.value)}
        >
          {options.map((opt, index) => (
            <option key={index} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default FilterSelect;
