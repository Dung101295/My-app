import FilterSelect from "./FilterSelect";

function FilterSection({ filters, onFilterChange }) {
  return (
    <div className="uk-card uk-card-default uk-card-body uk-margin">
      <h4 className="uk-heading-bullet">Bộ Lọc</h4>
      <form className="uk-grid-small" data-uk-grid>
        {filters.map((filter, index) => (
          <div className="uk-width-1-2@s" key={index}>
            <FilterSelect
              label={filter.label}
              options={filter.options}
              onChange={(value) => onFilterChange(filter.name, value)}
            />
          </div>
        ))}
      </form>
    </div>
  );
}

export default FilterSection;