// here we are going to make what is the best after seeing that all the things are working we will add createPosts 
import {useQuery} from "@tanstack/react-query"

import Post from "./components/Post"
import FilterPost from "./components/FilterPost"
import getPost from "./api/post.js"
import SortPost from "./components/SortingPost"
import { use, useState } from "react"
import ListPost from "./components/ListPost"



export default function Blog() {
  // here we will use what need to make the codes looks good 
  // and we will use states to store what we are suppose to inter in like author sortby and sortOrder as body quey 
  const [author,setAuthor]=useState("")
  const [sortBy,setSortBy]=useState("")
  const [sortOrder,setSortOrder]=useState("")


  // we are going on the creating the using query cleint to fetch the informations and updating the server and give use the information and also 
  //filtering 
  const queryPost= useQuery({
    queryKey:['posts',{author,sortBy,sortOrder}],
    queryFn:()=>getPost({author,sortBy,sortOrder})
  })
  const posts= queryPost.data ?? []
  return (<div>
    <FilterPost field={author} value={author} onChange={(value)=>setAuthor(value)}/>
    <SortPost fields={['createdAt','updatedAt']} value={sortBy} onChange={sortBy=>setSortBy(sortBy)}
    valueOrder={sortOrder} onOrderChange={value=>setSortOrder(value)}/>
    <ListPost posts={posts}/>
  </div>)
}