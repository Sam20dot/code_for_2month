// here is how we display data 
const sam ={name:"sam pray", url:"https://www.google.com/imgres?q=prople&imgurl=https%3A%2F%2Fwww.shutterstock.com%2Fimage-photo%2Fbusiness-prople-whith-hands-600w-377427721.jpg&imgrefurl=https%3A%2F%2Fwww.shutterstock.com%2Fimage-photo%2Fbusiness-prople-whith-hands-377427721&docid=qvTtM9ndwT5eJM&tbnid=V3W-jMdn653EAM&vet=12ahUKEwi1kOq9x-qPAxWLhf0HHe9aM9oQM3oECBcQAA..i&w=600&h=373&hcb=2&ved=2ahUKEwi1kOq9x-qPAxWLhf0HHe9aM9oQM3oECBcQAA"}
export default function DisplayData() {
    return (<div>
        <h1> the images is {sam.name}</h1>
        <img src={sam.url}/>
    </div>)
}