// here we are going to create the first componets for post 
import PropTypes from 'prop-types'




// this is the first componets which describe how post will be looking like 
export default function Post ({title,content,author}) {
    return ( <div> <article>
        <h2> title: {title}</h2>

       <p> {content}</p>
           
      
        <em >
            <br/>
            author:{author}

        </em>

    
    </article></div>
   )
}

// here we have to specify the rproptypes for make it easier to debug 
Post.prototype= {
    title:PropTypes.string.isRequired,
    content:PropTypes.string.isRequired,
    title:PropTypes.string.isRequired
}
