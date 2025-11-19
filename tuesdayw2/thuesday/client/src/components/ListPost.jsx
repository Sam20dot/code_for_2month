// here we are going to list the post based on the array of the objects 

import Post from "./Post.jsx";
import { Fragment } from "react/jsx-runtime";
export default function ListPost({posts=[]}) {
    // here we are going to use the spread syntax 

    return (<div>
        {posts.map((post)=>(<Fragment key={post._id}>
                <Post{...post}  />
                <hr/>
            </Fragment>)
            


        )}
    </div>)
}