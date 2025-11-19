// here we have exercise to make the button one which is component and the other which takes 
// taas html tage 
function Button ({label,className}) {
  return (
    <div >
      <button className={className}> {label}</button>
     
    </div>)
}
// the answers is that the best to use is to create the compont and then use it many time
// and this can be best for reusablity as react says make it once learn it everywhere 
// in react instead of every day writes the card we can make them before and we can use them a
// as the card blue
function Card({children}){
  return (<div className="font-bold p-6 text-center bg-blue-200 m-4 rounded">
    {children}
  </div>)
} 
export default function App() {
  return (<div><Card>
    <h1 className="text-3xl text-green-500"> we are here to help</h1>  
    <p className="font-semibold"> The people at this place are lovely</p>
    <Button label=" we are here to hear the world" className="rounded p-6 bg-green-200"/>
    </Card>
    <Card>
      <img className="rounded"/>
    </Card>
    </div>
    
    )
}