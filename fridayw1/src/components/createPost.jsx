import { useMutation ,useQueryClient} from "@tanstack/react-query";
import {useState} from "react"
import createPost from "../api/post.js"


export default function CreatePost() {
    const [title,setTitle]=useState("");
    const [author,setAuthor]=useState("");
    const [content,setContent]=useState("")

    // next parts is to post or send the staffs in the backend using mutatuib
    const queryClient= useQueryClient() 
    //hooks 
    const createpost=useMutation({
        mutationFn:()=>createPost({title,author,content}),
        onSuccess:queryClient.invalidateQueries(['posts'])
    })
    // then we are going to create the submition hundle 
    const hundleSubmit=(e) =>{
        e.preventDefault()
        createpost.mutate()
    }
    return (<div>
        <form onSubmit={hundleSubmit}>
            <div><label htmlFor="title"> title</label>
            <input type="text" id="title" value={title} onChange={e=>setTitle(e.target.value)}/>
            </div>

            <div>
                <label htmlFor="content">content</label>
                <textarea id="content" name="content" value={content} onChange={e=>setContent(e.target.value)}/>

            </div>
            <div>
                <label htmlFor="author"> author:</label>
                <input type="text" name="author" id="author" value={author} onChange={e=>setAuthor(e.target.value)}/>

            </div>
            <input type="submit" {}
            
        </form>
    </div>)

}