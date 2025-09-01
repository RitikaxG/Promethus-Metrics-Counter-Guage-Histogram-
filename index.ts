import express from "express"
import client from "prom-client";
import { metricsMiddleware } from "./metricsMiddlewares/middleware";

const app = express();
app.use(express.json())


// Every endpoint will use middleware 
app.use(metricsMiddleware);

app.get("/timer",async (req,res) => {
    await new Promise(s => setTimeout(s,1000*3))
    res.json({
        message : "Timer Completed"
    })
})

app.get("/cpu",(req,res) => {
    let sum = 0
    for(let i=0;i<100000000;i++){
        sum += i
    }
    return res.json({
        message : "Expensive operation successfully completed",
        sum 
    })
})

app.get("/health",(req,res) => {
    return res.send("ok")
})

app.get("/metrics", async(req, res) => {
    const metrics = await client.register.metrics();
    res.set('Content-Type',client.register.contentType); // Set the contentType to be format of whatever is returned
    res.end(metrics)
})

app.listen(3000,()=>{
    console.log("Listening on port 3000")
})