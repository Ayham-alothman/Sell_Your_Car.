import { Request,Response,NextFunction } from "express";

const ValditionDataVarifyPhone=(req:Request,res:Response,next:NextFunction)=>{
    try{
        if(!req.body.code){throw{state:400,message:`do't have code field`}}
        if(!req.body.name){throw{state:400,message:`do't have name field`}}
        if(!!req.body.phone){throw{state:400,message:`do't have phone field`}}
        if(!req.body.password){throw{state:400,message:`do't have password field`}}
    }
    catch(e:any){
        if(e.state&&e.message){res.status(e.state).json({message:e.message})}
        else if(e instanceof Error){res.status(403).json({message:e.message})}
        else {res.status(403).json({message:`there issue in request at ValditionDataVarifyPhone`})}
    }
}

export {ValditionDataVarifyPhone}