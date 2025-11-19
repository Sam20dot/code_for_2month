// let start with post compoents for here 
import PropTypes from "prop-types"



export default function Post({title,author,content}) {
    return (<div>

        <h2> title:{title}</h2>

        <p>content:{content}</p>
        <em>
            <br/>
            author: <strong> {author}</strong>
        </em>
    </div>)
}

Post.propTypes={
    title:PropTypes.string.isRequired,
    auhor:PropTypes.string.isRequired,
    content:PropTypes.string.isRequired
}
