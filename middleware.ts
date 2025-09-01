import type { Request, Response, NextFunction } from "express";

export const middleware = (req : Request,res : Response, next : NextFunction) => {
    const startTime = Date.now();
    
    res.on("finish",()=>{
        const endTime = Date.now();
        console.log(`Time taken : ${endTime - startTime}ms | Method Type : ${req.method} | Request route : ${req.path}`)

    })

    next()
}
