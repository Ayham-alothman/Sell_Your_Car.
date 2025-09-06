import { NextFunction,Request,Response } from "express";
import mongoose, { connect } from "mongoose";
import { Subscription } from "../../model/schema/subscript.schema.model";


const ValditionSubscriptMiddleware=async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const idUser=res.locals.dataPerson.id;
        await connect(`mongodb://localhost:27017/servercar`)
        const Docsubscript=await Subscription.findOne({ownuser:idUser});
        await mongoose.connection.close();
        if(Docsubscript?.state==`active`){next()}
        else if(Docsubscript?.state==`inactive`){
            throw {state:400,message:`the subscript is termintaed must be reactive `}
        }
        else {throw  { state: 404, message: `Subscription not found` };}


    }
    catch(e:any){
        if(e.state&&e.message){res.status(e.state).json({message:e.message})}
        else if(e instanceof Error){res.status(403).json({message:e.message})}
        else {res.status(403).json({message:`there issue in request at check subscript`})}
    }
}

export {ValditionSubscriptMiddleware}