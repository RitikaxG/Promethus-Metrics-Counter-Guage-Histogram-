import client from "prom-client"
import type { Request, Response, NextFunction} from "express"


// Create a counter metric
export const requestCounter = new client.Counter({
    name : "total_http_request",
    help : "Total no. of HTTP Requests",
    labelNames : ["method","route","status_code"]
})

