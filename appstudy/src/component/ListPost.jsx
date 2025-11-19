// now we can writes the codes which are look creaner using the two important thinsg 
// the fisrst one is the spread syntax and the using the fragments way to make things 
import { Fragment } from "react";
import PropTypes from "prop-types";
import Post from "./Post";

// here we need the post function which takes the array of the posts and map them or just list them as 
// we have seen that the array that can be used to mapp 
// so here we use what we can call the spread synctax which is easy to use and to make it more wonderfull 
export default function PostList({Posts=[]}) {
    return (<div>
        {Posts.map(post=>(
            <Fragment>
                <Post {...post} key={post._id}/>
                <hr/>

                
            </Fragment>
        ))}
    </div>)
}
// here we specify what the post could be for that help us to deburg and 
// to sport the error in good way 

PostList.prototype={
    posts:PropTypes.arrayOf(PropTypes.shape(Post.propTypes)).isRequired
}