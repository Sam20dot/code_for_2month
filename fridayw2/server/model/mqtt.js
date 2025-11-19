import mqtt from "mqtt"

const client=mqtt.connect("mqtt://localhost:1883")

//event listers 
client.on("connect",()=>{
    console.log(" mqtt has been connected")
})