import client from "prom-client";

export const httpRequestDurationMillisecond = new client.Histogram({
    name : "http_request_duration_ms",
    help : "Duration of http requests in millisecond",
    labelNames : ["method", "route", "status_code"],
    buckets : [0.1,5,15,50,100,300,500,1000,2000,3000,5000] // Key points u want to measure
})