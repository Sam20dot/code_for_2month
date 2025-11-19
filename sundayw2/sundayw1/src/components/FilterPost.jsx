// here we are going to make the filter functions 



export default function FilterPost({field,value,onChange}){
    return(<div>
        <label htmlFor={`filter-${field}`}>field</label>
        <input type="text" id={`filter-${field}`} value={value} onChange={e=>onChange(e.target.value)}/>
        
    </div>)
}