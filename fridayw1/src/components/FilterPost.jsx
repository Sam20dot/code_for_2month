// let came in filtering the post here we will need the following things 
/**
 * we will need the field to filter with its value and becouse that will be an imput it trigger the events 
 * and so we will need the events listerner which will listen to the events and agains 
 * becouse is an input we have to taget and the value that has been intered 
 */
export default function FilterPost({field,value,onChange}) {
    return (<div>
        <label htmlFor={`filter-${field}`}>field for filter :</label>
        <input type="text" id={`filter-${field}`} name={`filter-${field}`} value={value} onChange={e=>onChange(e.target.value)}/>
    </div>)
}