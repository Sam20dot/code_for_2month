// this is the where we are going to define the post commponent and how they will look like 

export default function Post({title,author,content}) {
    return (<div>
        <h2> title:{title}</h2>

        <div>{content}</div>
        <em >
            <br/>
            author:{author}
        </em>
    </div>)
}