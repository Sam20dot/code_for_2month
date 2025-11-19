
import { useQuery } from "@tanstack/react-query"
import { getPosts } from "./api/post.js"
import CreatePost from "./component/createPost"
import PostFilter from "./component/PostFilter"
import PostSorting from "./component/SortPost"
import PostList from "./component/ListPost"
import {useState} from 'react'





export  default function Blog() {
    
    const [author,setAuthor]=useState("")
    const [sortBy,setSortBy]=useState('createdAt')
    const [sortOrder,setSortOrder]=useState('desending')



    const postquery=useQuery({
        queryKey:['posts',{author,sortBy,sortOrder}],
        queryFn:()=>getPosts({author,sortBy,sortOrder})
    })
    const posts=postquery.data ?? []
    console.log(posts)




 return (
 <div style={{ padding: 8 }}>
 <CreatePost />
 <br />
 <hr />
 Filter by:
 <PostFilter field='author' 
 value={author}
 onChange={value=>setAuthor(value)}
 />
 <br />
 <PostSorting fields={['createdAt', 'updatedAt']} orderValue={sortBy} onChange={orderValue=>setSortBy(orderValue)}/>
 <hr />
 <PostList Posts={posts} />
 </div>
 )
}