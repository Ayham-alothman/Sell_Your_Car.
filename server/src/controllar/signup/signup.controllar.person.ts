import { Request,Response,NextFunction } from "express"
import { GenerateFourDigitNumber } from "../../functions/mix/generate.code.otp"
import { StorageSignupdata } from "../../functions/storage.memory/storage.data.signup";

const SignupPersonControllar=async(req:Request,res:Response)=>{
    try{
        const {name,phone,password}=req.body;
        const Code=GenerateFourDigitNumber();
        await StorageSignupdata(name,phone,password,Code);
        // send code to phone 
        res.status(200).end();
        
    }
    catch(e:any){
        if(e.state &&e.message){res.status(e.state).json(e.message)}
        else if(e instanceof Error){res.status(403).json(e.message)}
        else{res.status(403).json(`there issue in request or internal problem in server`)}
    }
}

export {SignupPersonControllar}