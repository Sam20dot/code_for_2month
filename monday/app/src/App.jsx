// here we are on the next chapter react using the hooks 
// here we are going to create the hook to count here when we say states 
// this is what helps the react app to remamber things 
import { useState } from "react";

function Count({init}) {
  const [ count,setCount]=useState(init);
const [init,setInit]=useState(0)

  const hundleCount=()=> {
    setCount(count+1)
  }
  return (<div className="bg-green-900 text-white">
    <input type="text" name=" choose value " value={init} onChange={()=>setInit(init)}/>
    <button onClick={hundleCount} className="rounded text-center shadow hover:bg-white hover:text-black bg-green-300 mb-6 mt-6 m-16 p-6"><span className="text-3xl">count:</span></button>
    <p> this is what is being counted {count}</p>
  </div>)

} 
export default function App() {
  return (<Count init={5oiuytrddfghjklkuyt}/>)
}