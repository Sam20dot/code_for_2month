
import { getPosts } from "./api/post.js";
import ListPost from "./components/ListPost.jsx";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import PostSorting from "./components/sortingPost.jsx";
import PostFilter from "./components/filterPost.jsx";

export default function Blog() {
    const [author ,setAuthor]=useState("")
    const [sortBy,setSortBy]=useState("")
    const [sortOrder,setSortOrder]=useState("")
    const querypost=useQuery({
        queryKey:['posts',{author,sortBy,sortOrder}],
        queryFn:()=>getPosts({author,sortBy,sortOrder})



    } 
  
)
 const posts=querypost.data ?? []
    return(<div>
        <ListPost posts={posts}/>
        <PostFilter field='author'
        value={author}
        onChange={(value)=>setAuthor(value)}/>
        <PostSorting field={['createdAt',"updatedAt"]} value={sortBy}
        onChange={(value)=>setSortBy(value)}
        orderValue={sortOrder} onOrderChange={(orderValue)=>setSortOrder(orderValue)}/>
    </div>)
}

