import { Request,Response,NextFunction } from "express"
import { ValditionCodeOtp } from "../../functions/storage.memory/valdition.code.otp";
import { StorePersonDb } from "../../model/signup/user/signup.model.person";

const VarifyPhoneControllar=async(req:Request,res:Response)=>{
    try{
     const {code,name,phone,password}=req.body;
     await ValditionCodeOtp(phone,code);
     const DataUser=await StorePersonDb(name,phone,password);
     res.status(200).json(DataUser)
    }
    catch(e:any){
        if(e.state &&e.message){res.status(e.state).json(e.message)}
        else if(e instanceof Error){res.status(403).json(e.message)}
        else{res.status(403).json(`there issue in request in  or internal problem in server`)}
    }
}

export {VarifyPhoneControllar}