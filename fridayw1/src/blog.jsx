// let start simple 
import getPost from "./api/post.js";
import { useQuery } from "@tanstack/react-query";
import ListPost from "./components/ListPost.jsx";
import FilterPost from "./components/FilterPost.jsx";
import { useState } from "react";
import SortPost from "./components/SortingPost.jsx";



export default function Blog() {
  const [author,setAuthor]=useState("")
  const [sortBy,setSortBy]=useState("createdAt");
  const [sortOrder,setSortOrder]=useState("")


  const postquery= useQuery({
    queryKey:["posts",{author,sortBy,sortOrder}],
    queryFn:()=>getPost({author,sortBy,sortOrder})
  })
  const posts= postquery.data ?? []
  console.log(posts)
  return (<div> 
    <FilterPost field={author} value={author} onChange={(author)=>setAuthor(author)}/>
    <SortPost fields={['createdAt','updatedAt']} value={sortBy} onChange={(value)=>setSortBy(value)}
      valueOrder={sortOrder} onOrderChange={(valueOrder)=>setSortOrder(valueOrder)}
      />
    <ListPost posts={posts}/>
   
  </div>)
}