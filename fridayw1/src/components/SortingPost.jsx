// here in sorting we have to use the select and ised the select we have to put the map of the filed 
export default function SortPost({fields=[],value,onChange,valueOrder,onOrderChange}) {
    return (<div>
        <label htmlFor="sortBy">sort By</label>

        <select name='sortBy' id="sortBy" value={value} onChange={e=>onChange(e.target.value)}>
            {fields.map((field)=>(
                <option key={field} value={field}>{field}</option>
            ))}
        </select>
        <label htmlFor="sortOrder">sort Order:</label>
        <select name="sortOrder" value={valueOrder} id="sortOrder" onChange={e=>onOrderChange(e.target.value)}>
            <option value={'descending'}>descending</option>
            <option value={'ascending'}> ascending</option>
        </select>
    </div>)
}