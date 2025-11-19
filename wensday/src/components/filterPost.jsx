// here we are filtering the post and we are going to have the components that has the field 
//valuse and onchange 
// and i have to rememner that this is the components which may acts as the class and all is the blue print 


import PropTypes from "prop-types"

export default function PostFilter({field,value,onChange}) {

    // mistake i have forgoten to use the {} becouse that was the javascripts codes that is going to be recieved 

    return (<div>
        <label htmlFor={`filter-${field}`}>{field}</label>
        <input name={`filter-${field}`} id={`filter-${field}`} value={value} onChange={e=>onChange(e.target.value)}/>
    </div>)
}

// here we are going to specify the type of the the fields and 
// and the props 
PostFilter.propTypes={
    field:PropTypes.string.isRequired,
    value:PropTypes.string.isRequired,
    onChange:PropTypes.func.isRequired
}