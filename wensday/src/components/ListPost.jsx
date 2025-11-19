// here we are going to list the post besed on the dofferent things 
// here we immport the post components and then after that we will use the sam formats to list all the list 
import Post from "./Post";
import { Fragment } from "react";
import PropTypes from "prop-types"


export default function ListPost({posts=[]}){

    return (<div>
        {posts.map(post=>(
            <Fragment>
                <Post {...post} key={post._id} />
                <hr/>
                </Fragment>


            // we use here the spread synstax 
            
        ))}
    </div>)
}
ListPost.prototype={
    posts:PropTypes.arrayOf(PropTypes.shape(Post.PropTypes)).isRequired
}