function Greeting({name}) {
  return (<div className="text-2xl font-bold tex-center text-blue-600">
    <h1> hello this is <span className="text-green-900"> {name}</span></h1>

  </div>)
}
export default function  App() {
  return (<div className="p-6">
    <Title title=" this is where we meet and become happy" className="text-green-900"/>
    <Greeting name=" sam Pray"/>
    <Greeting name=" poeple"/>
    <Button label=" click me myfriend "/>
    <Button2 label=" what happen we no one is there to save u"
     color="bg-blue-200 p-6 rounded "/>
  </div>)
}
// exercise 
 // make the title component that render the h and using text-4xl and desplay welcome 
 function Title({title}) {
  return (<div className="text-4xl">
    {title}
  </div>)
 }

 //exercise 2 to create the button which render the name 
 function Button({label}) {
  return (<button className="p-4 rounded font-bold bg-blue-200 m-6">
    {label}
  </button>)
 }

 // exercise for modifying the color and label as components 
 function Button2({label,color}) {
  return (<div>
    <button className={color}>
      {label}
    </button>
  </div>)
 }