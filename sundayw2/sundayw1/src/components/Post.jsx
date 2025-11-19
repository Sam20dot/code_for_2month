// here we start from the post component how the post componet will look like 

export default function Post({title,content,author}) {
    return (<div>
    <h1> title:{title}</h1>
    <div> {content}</div>

    <em >
        <br/>
        author :{author}
    </em>
    </div>)
}