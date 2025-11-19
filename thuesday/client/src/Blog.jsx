// this is the main interance of the app and this where all the will relay 

import { getPost } from "./api/post";
import ListPost from "./components/ListPost";
import { useQuery } from "@tanstack/react-query";
import FilterPost from "./components/filterPost";
import SortingPosts from "./components/sortingPost";
import { useState } from "react";
import CreatePost from "./components/createPost";


export default function Blog() {
    const [author,setAuthor]=useState("")
    const [sortBy,setSortBy]=useState("createdAt")
    
    const [sortOrder,setSortOrder]=useState('ascending')

    const querypost= useQuery({
        queryKey:['posts',{author,sortBy,sortOrder}],
        queryFn:()=>getPost({author,sortBy,sortOrder})
    })
    const posts=querypost.data ?? []
    return (<div>
        <CreatePost/>
        <FilterPost field={author}
        value={author}
        onChange={value=>setAuthor(value)}/>

       


        <SortingPosts 
        fields={["createdAt","updatedAt"]}
        value={sortBy}
        onChange={value=>setSortBy(value)}
        valueOrder={sortOrder}
        onOrderChange={valueOrder=>setSortOrder(valueOrder)}/>


        <ListPost posts={posts}/>
         
        </div>)


}