import PropTypes from "prop-types"



export default function Post({title, content,author}) {
    return (<article>
        <h3> {title}</h3>
        <div> {content}</div>
        {author && (
            <em>
                <p> it has been writen by {author}</p>
            </em>
        )}
    </article>)
}

// here we are going to use the proptype here 
Post.propTypes = {
  title: PropTypes.string.isRequired,
  contents: PropTypes.string,
  author: PropTypes.string,
}

