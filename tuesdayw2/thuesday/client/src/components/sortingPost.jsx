// then here we are going to writes the codes for the sorting post 
import PropTypes from "prop-types"

export default function SortingPosts({
    fields=[],value,onChange,valueOrder,onOrderChange
}) {
    return (<div>
        <label htmlFor="sortBy">sort By:</label>
        <select name="sortBy"
        value={value}
        id="sortBy"
        onChange={e=>onChange(e.target.value)}>
          {fields.map(field=>(
            <option key={field}  value={field}>{field}</option>
          ))}
        </select>
        <label htmlFor="sortOrder"> sort Order:</label>
        <select name="sortOrder" id="sortOrder" value={valueOrder} 
        onChange={e=>onOrderChange(e.target.value)}>
            <option value={'ascending'}> ascending</option>
            <option value={"descending"}>descending</option>
        </select>
    </div>)
}


// here we have to put the way to descibe the way the codaes may behave 
SortingPosts.propTypes={
    fields:PropTypes.arrayOf(PropTypes.string).isRequired,
    value:PropTypes.string.isRequired,
    onChange:PropTypes.func.isRequired,

    valueOrder:PropTypes.string.isRequired,
    onOrderChange:PropTypes.func.isRequired
}