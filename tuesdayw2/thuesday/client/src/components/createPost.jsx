// here we are going to import the different modules to use in this creating posts 
import { createPost } from "../api/post.js";
import {useMutation,useQueryClient} from "@tanstack/react-query"
import {useState} from "react"

export default function CreatePost() {
    const [title,setTitle]= useState("")
    const [author,setAuthor]=useState("")
    const [content,setContent]=useState("")


    // here we are going to use the mutation as the way for make the post 
    const queryClient=useQueryClient()
    const createPostMutation = useMutation({
        mutationFn:()=>createPost({title,author,content}),
        onSuccess:()=>queryClient.invalidateQueries(['posts'])
    })

    // and then here we are going to use the hundle submit to handle the way the submition using 
    // the methods which is called use mutationo 
    const hundleSubmit=(e)=>{
        e.preventDefault()
        

        // here we must hundle that to the the one which is read for hundle it 
        createPostMutation.mutate()

        
    }

return (<form onSubmit={hundleSubmit}>
            <label htmlFor="create-title"> title:</label>
            <input name="create-title"
            id="create-title" 
            value={title}
            onChange={e=>setTitle(e.target.value)}/>
            <br/>

            <label htmlFor="create-author">author:</label>
            <input type="text" name="create-author" id='create-author' 
            value={author}
            onChange={e=>setAuthor(e.target.value)}/>
            <br/>


           <textarea  value={content} onChange={e=>setContent(e.target.value)}/>
            <br/>
            <br/>
            <input type="submit" value={createPostMutation.isPending ?'creating....' :"create"}
            disabled={!title || createPostMutation.isPending}/>


            {createPostMutation.isSuccess ?(
                <>
                <br/>
                post has been created successfuly 
                </>
            ):null}

            

        </form>)
}