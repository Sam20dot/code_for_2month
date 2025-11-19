import Post from "./components/Post";
import AlertButton from "./learning/eventHundle";

export  function Blog() {
  return (<div> 
    <ButtonP/>
    <Post
  
    title=" this is the head "
    content=" when we start to find love we found what we will let after our life "
    author=" sam Pray"/>
    <Button/>
    <Button1/>
    </div>
 
  )
}

function Button () {
  const hundleClick=()=>{
    alert(" the codes we are finding the codes and learn the codes and i want to be the first ")
    // here we have to pass the hundle events with the as props in the jsx format
    
  }
  return (<button onClick={hundleClick}>
    <h1> this is the best button ever </h1>
  </button>)
}

// here we are going to add the next button which will be better to use 
function Button1() {
  // here in the event hundler we will use the inline function and also the allow function 
  return (<button onClick={()=>{
    alert(" wow this is the event hundle within the inside ")
  }}> <h2> have u ever things in this was </h2></button>) 
}

// here wea re going to writes the button which can be used at everything 
function ButtonP() {
  return (<div><AlertButton message=" hello myfriend what about">
    we are here 
  </AlertButton>
  <AlertButton message=" play what it means to be the best of all the time and do what couses to rich ">
    we play
  </AlertButton>
  <AlertButton message=" upload the button and add the codes for the people whoa re there ">
    do whatever u want 
  </AlertButton>
  </div>
  )
}