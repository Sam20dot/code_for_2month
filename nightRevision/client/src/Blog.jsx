// this is the main interance of the app and this where all the will relay 

import { getPost } from "./api/post";
import ListPost from "./components/ListPost";
import { useQuery } from "@tanstack/react-query";


export default function Blog() {
    const querypost= useQuery({
        queryKey:['posts'],
        queryFn:()=>getPost()
    })
    const posts=querypost.data ?? []
    return (<ListPost posts={posts}/>)


}