import { Request, Response } from "express";
import { StoreCarViewerModel } from "../../model/add.vehcile/viewer.add.vehcile.model/add.vehcile.viewer.car.model";
import { StoreBusViewerModel } from "../../model/add.vehcile/viewer.add.vehcile.model/add.vehcile.viewer.bus.model";
import { StoreBikeViewerModel } from "../../model/add.vehcile/viewer.add.vehcile.model/add.vehcile.viewer.bike.model";
const AddVehicalViewerContollar = async (req: Request, res: Response) => {
  try {
    const { typevehicle, brand, model, price, location, description, year,newcar } =
      req.body;
    const ownId = res.locals.dataPerson.id || res.locals.dataPerson._id;
    const imageUrl: string = res.locals.imageUrl;
    const groupImage: string[] = res.locals.groupImage;
    if (typevehicle == `car`) {
      const { details_car1, details_car2, details_car3 } = req.body;
      const DataCar = await StoreCarViewerModel(
        ownId,
        brand,
        model,
        year,
        price,
        location,
        imageUrl,
        newcar,
        groupImage,
        description,
        details_car1,
        details_car2,
        details_car3
      );
      res.status(200).json({detailsVehicle:DataCar});
    } else if (typevehicle == `bus`) {
       const { details_bus1, details_bus2, details_bus3 } = req.body;
       const DataCar = await StoreBusViewerModel(
         ownId,
         brand,
         model,
         year,
         price,
         location,
         imageUrl,
         newcar,
         groupImage,
         description,
         details_bus1,
         details_bus2,
         details_bus3
       );
       res.status(200).json({detailsVehicle:DataCar});
       
    } 
      else if (typevehicle == `bikemotore`) {
        const { details_motor1, details_motor2 } = req.body;
        const DataCar = await StoreBikeViewerModel(
         ownId,
         brand,
         model,
         year,
         price,
         location,
         imageUrl,
         newcar,
         groupImage,
         description,
         details_motor1,
         details_motor2,
         
       );
       res.status(200).json({detailsVehicle:DataCar});
    }
  } catch (e) {
    if(e instanceof Error){res.status(403).json({message:e.message})}
    else{res.status(403).json({msgDeveoper:`there issue in controllar`,message:e})}
  }
};

export { AddVehicalViewerContollar };
