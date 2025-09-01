import client from "prom-client"

// Create gauge metrics to track activeRequest
export const activeRequestGauge = new client.Gauge({
    name : "active_requests",
    help : "No of active requests"
})