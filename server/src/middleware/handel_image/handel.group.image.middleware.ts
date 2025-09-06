import { Request,Response,NextFunction } from "express"
import sizeOf from 'image-size';
import { UploadedFile } from "../../interface/index.interface"
import { StoreImageWithoutInterestInFreeImage } from "../../functions/image/store.image.without.intrest.freeimage";

const HandelGroupofImages=async (req:Request,res:Response,next:NextFunction)=>{
    const AllImageUrlStore:String[]=[];
    try{
        const AllFile:UploadedFile[]=req.files as UploadedFile[];
        const allowedMimes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
        
        for(let file of AllFile){
            if(allowedMimes.includes(file.mimetype)){
                let dimensions = sizeOf(file.buffer);
                if(dimensions.width > 300 || dimensions.height > 300){
                    if (file.size < 8 * 1024 * 1024){
                        const UrlImage=await StoreImageWithoutInterestInFreeImage(file.buffer);
                        if(UrlImage){AllImageUrlStore.push(UrlImage)}
                         
                    }
                }
            }
        }
        res.locals.groupImage=AllImageUrlStore;
        next();

    }
    catch(e){
        res.locals.groupImage=AllImageUrlStore;
        next();
    }
}

export {HandelGroupofImages}