// this is was first hard for me to see the that works
// this for filtering the post 
export default function SortingPost({fields=[],value,onChange,ordervalue,onOrderChange}) {


    // fisst we have to sort by the field of created at and updated at 
    // and then after we will sort with the decreasing and increase using the name 
    return (<div>
        <label htmlFor="sortBy">sort By:</label>
        <select id="sortBy" value={value} onChange={e=>onChange(e.target.value)}>
            {fields.map((field)=>(
                <option key={field} value={field}>{field}</option>

            ))}
        </select>
        <label htmlFor="sortOrder"> sortOrder:</label>
        <select id="sortOrder" value={ordervalue} onChange={e=>onOrderChange(e.target.value)}>
            <option value={'descending'}>descending</option>
            <option value={'ascending'}> ascending</option>
        </select>
    </div>)
}