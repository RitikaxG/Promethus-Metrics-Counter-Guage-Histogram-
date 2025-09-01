import type { Request, Response, NextFunction } from "express";
import { requestCounter } from "./requestCounter";
import { activeRequestGauge } from "./activeRequests";
import { httpRequestDurationMillisecond } from "./httpRequestDuration";

export const metricsMiddleware = (req : Request, res: Response, next : NextFunction) => {
    const startTime = Date.now();
    activeRequestGauge.inc()

    // Whenever res finishes increment all metrics
    res.on("finish",() => {
        const endTime = Date.now();
        const duration = endTime - startTime;

        console.log(`Request time : ${endTime - startTime}`)

        requestCounter.inc({
        method : req.method,
        route : req.route ? req.route.path : req.path,
        status_code : res.statusCode
        })

        httpRequestDurationMillisecond.observe({
        method : req.method,
        route : req.route ? req.route.path : req.path,
        status_code : res.statusCode
        },duration)


        // Dec active req count only when req is finished
        activeRequestGauge.dec()
    })

    next()
}
