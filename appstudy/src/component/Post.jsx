// here we are going to create the post component which will takes the title content and author 
// and return the the all 
export default function Post({title ,author,content}) {
    return (<article>
        
         <strong> {title}</strong>  
        
        <div >
            {content}
        </div>
        <em>
            <br/>
            written by {author} 

        </em>

    </article>)
}