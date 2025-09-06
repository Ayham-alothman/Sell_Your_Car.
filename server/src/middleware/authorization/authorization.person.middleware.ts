import {Request,Response, NextFunction } from "express";
import jwt from 'jsonwebtoken';
import mongoose,{ connect } from "mongoose";
import { User } from "../../model/schema/user.schema.model"; 

interface viewerSchema {
    id:string,
    role:string
}

const AuthoriztionPerson=async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const token =req.cookies.token||req.header('Authorization');
        if (!token) {
            return res.status(401).json({ message: 'No token, authorization denied' });
          }


        const decoded = jwt.verify(token,`magazin`) as viewerSchema ;
        if(decoded.role!=`person`){
            return res.status(403).json({ message: 'Unauthorized for this action' });
        }
        if(!mongoose.isValidObjectId(decoded.id)){
           throw {state:400,message:`the id not correct`}
        }
        await connect(`mongodb://localhost:27017/servercar`)
        const DocUser=await User.findById(decoded.id);
        await mongoose.connection.close();
        if(!DocUser){
            throw {state:403,message:`the user not found you use fack token `}
        }

        res.locals.dataPerson=decoded;
        next();
    }
    catch(e:any){
        if(e.state&&e.message){res.status(400).json({message:e.message})}
        else if (e instanceof Error){res.status(403).json({message:e.message})}
        else{res.status(500).json({ message: `there issue in request at authoriz request` }); }
    }
}

export {AuthoriztionPerson}