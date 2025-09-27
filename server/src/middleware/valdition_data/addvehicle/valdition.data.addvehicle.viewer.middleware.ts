import { Request,Response,NextFunction } from "express";

import { UploadedFile } from "../../../interface/index.interface";


const ValditionDataVehcileForViewer=async (req:Request,res:Response,next:NextFunction)=>{
    try{
        const DataIncome=req.body;
        if(!DataIncome.typevehicle){throw {state:400,message:`the data income do't have type vehicle`}}
        if (!['car', 'bus', 'bikemotore'].includes(DataIncome.typevehicle)) {
            throw {state:400,message:`the typevehicle must be one of this [car,bus,bikemotore] only`}
        }
        if(!DataIncome.brand||DataIncome.brand.length<3){throw{state:400,message:`do't have brand or name of brand do't found `}}
        if(!DataIncome.model||DataIncome.model.length<2){throw{state:400,message:`do't have model or name of model do't found`}}
        if( !('newcar' in DataIncome)&& typeof DataIncome.newcar!=`boolean` ){throw {state:400,message:`do't have newcar field for know the vechil new or not`}}
        if(!DataIncome.price&&isNaN(DataIncome.price)){throw{state:400,message:`the price not found or there problem in formate number `}}
        if(!DataIncome.location){throw{state:400,message:`not have filed location`}}
        if(!DataIncome.year||isNaN(DataIncome.year)){throw{state:400,message:`not have filed year or year not number`}}
        if(!DataIncome.description){throw{state:400,message:`not have filed description`}}
        
        if(DataIncome.typevehicle=='car'){
            if(!DataIncome.details_car1||isNaN(DataIncome.details_car1)){throw {state:400,message:`must be all details car have`}}
            if(!DataIncome.details_car2||isNaN(DataIncome.details_car2)){throw {state:400,message:`must be all details car have`}}
            if(!DataIncome.details_car3||isNaN(DataIncome.details_car3)){throw {state:400,message:`must be all details car have`}}
        }
        else if(DataIncome.typevehicle=='bus'){
            if(!DataIncome.details_bus1||isNaN(DataIncome.details_bus1)){throw {state:400,message:`must be all details bus have`}}
            if(!DataIncome.details_bus2||isNaN(DataIncome.details_bus2)){throw {state:400,message:`must be all details bus have`}}
            if(!DataIncome.details_bus3||isNaN(DataIncome.details_bus3)){throw {state:400,message:`must be all details bus have`}}
        }
        else if(DataIncome.typevehicle=='bikemotore'){
            if(!DataIncome.details_motor1||isNaN(DataIncome.details_motor1)){throw {state:400,message:`must be all details bikemotore have`}}
            if(!DataIncome.details_motor2||isNaN(DataIncome.details_motor2)){throw {state:400,message:`must be all details bikemotore have`}}
        }

        let imagebaseFound=false;
        for(let file of req.files as UploadedFile[]  ){
            if(file.fieldname==`baseimage`){imagebaseFound=true;break;}
        }
        if(!imagebaseFound){throw {state:400,message:`do't match filed baseimage`}}
        next();
        

    }
    catch(e:any){
        if(e.state&&e.message){res.status(e.state).json({message:e.message})}
        else if(e instanceof Error){res.status(403).json({message:e.message})}
        else {res.status(403).json({message:`there issue in request at check data vehicle`})}
    }
} 

export {ValditionDataVehcileForViewer}