import { Request, Response } from "express";

import { StoreBusPersonModel } from "../../model/add.vehcile/person.add.vehcile.model/add.vehicle.person.bus.model";
import { StoreBikePersonModel } from "../../model/add.vehcile/person.add.vehcile.model/add.vehicle.person.bike.model"; 
import { StoreCarPersonModel } from "../../model/add.vehcile/person.add.vehcile.model/add.vehicle.person.car.model";

const AddVehicalPersonContollar = async (req: Request, res: Response) => {
  try {
    const { typevehicle, brand, model, price, location, description, year } =
      req.body;
    const ownId = res.locals.dataPerson.id || res.locals.dataPerson._id;
    const imageUrl: string = res.locals.imageUrl;
    const groupImage: string[] = res.locals.groupImage;
    if (typevehicle == `car`) {
      const { details_car1, details_car2, details_car3 } = req.body;
      const DataCar = await StoreCarPersonModel(
        ownId,
        brand,
        model,
        year,
        price,
        location,
        imageUrl,
        groupImage,
        description,
        details_car1,
        details_car2,
        details_car3
      );
      res.status(200).json({detailsVehicle:DataCar});
    } else if (typevehicle == `bus`) {
      
      const { details_bus1, details_bus2, details_bus3 } = req.body;
      const DataCar = await StoreBusPersonModel(
        ownId,
        brand,
        model,
        year,
        price,
        location,
        imageUrl,
        groupImage,
        description,
        details_bus1,
        details_bus2,
        details_bus3
      );
      res.status(200).json({detailsVehicle:DataCar});
       
    } 
      else if (typevehicle == `bikemotore`) {
        const { details_motor1, details_motor2  } = req.body;
        const DataCar = await StoreBikePersonModel(
          ownId,
          brand,
          model,
          year,
          price,
          location,
          imageUrl,
          groupImage,
          description,
          details_motor1,
          details_motor2
          
        );
        res.status(200).json({detailsVehicle:DataCar});
    }
  } catch (e) {
    if(e instanceof Error){res.status(403).json({message:e.message})}
    else{res.status(403).json({msgDeveoper:`there issue in controllar`,message:e})}
  }
};

export { AddVehicalPersonContollar };
