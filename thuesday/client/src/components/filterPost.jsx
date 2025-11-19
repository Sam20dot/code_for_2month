// this is the component that will be used for filtering the posts 

import PropTypes from "prop-types"


export default function FilterPost({field,value,onChange}) {
    return (<div>
        <label htmlFor={`filter-${field}`}>field:</label>
        <input  id={`filter-${field}`} type="text"value={value} onChange={e=>onChange(e.target.value)}/>

    </div>)
}

// here we are goint to choose based on the following 
FilterPost.propTypes={
    field:PropTypes.string.isRequired,
    value:PropTypes.string.isRequired,
    onChange:PropTypes.func.isRequired
}
