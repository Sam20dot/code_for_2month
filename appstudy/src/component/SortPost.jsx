// this is the field for sorting between the field besed on different options 
import PropTypes from "prop-types"

export default function PostSorting({ fields = [], value, orderValue, onChange, onOrderValue }) {
  return (
    <div>
      <label htmlFor="sortBy">Sort By:</label>
      <select
        name="sortBy"
        id="sortBy"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {fields.map((field) => (
          <option key={field} value={field}>
            {field}
          </option>
        ))}
      </select>

      <label htmlFor="sortOrder"> Sort Order:</label>
      <select
        name="sortOrder"
        id="sortOrder"
        value={orderValue}
        onChange={(e) => onOrderValue(e.target.value)}
      >
        <option value="ascending">Ascending</option>
        <option value="descending">Descending</option>
      </select>
    </div>
  );
}

PostSorting.propTypes = {
  fields: PropTypes.arrayOf(PropTypes.string).isRequired,
  value: PropTypes.string.isRequired,
  orderValue: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  onOrderValue: PropTypes.func.isRequired,
};