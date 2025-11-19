import Post from "./Post";
import { Fragment } from "react";

export default function ListPost({posts=[]}) {
    return (<div>
        {posts.map((post)=>(
            <Fragment key={post>_id}>
                <Post {...post}/>
            </Fragment>
        ))}
    </div>)
}