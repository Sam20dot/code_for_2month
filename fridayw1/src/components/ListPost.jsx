// we have made the mistakes for long the key is going on the fist elements returned by the elements 

import Post from "./Post";
// becouse even we will list all the list we will need to list them using the other and formats from post its self 



import { Fragment } from "react";


export default function ListPost({posts=[]}) {
    return (<div>
        {posts.map((post)=>(
            <Fragment key={post._id}>
                <Post {...post} />
                <hr/>
            </Fragment>
        ))}
    </div>)
}

