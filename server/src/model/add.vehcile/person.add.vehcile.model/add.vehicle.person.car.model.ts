import mongoose, { connect } from "mongoose";
import { Vehicle } from "../../schema/vehicle.schema.model";

const StoreCarPersonModel = async (
  own: string,
  brand: string,
  model: string,
  year: number,
  price: number,
  location: string,
  baseimage: string,
  groupimage: string[],
  description: string,
  details_car1: number,
  details_car2: number,
  details_car3: number
) => {
  const typevehicle = `car`;
  const newcar=false;
  const pending=`pendding`;
  try {
    await connect(`mongodb://localhost:27017/servercar`);
    const DocVehicle = new Vehicle({
      own,
      typevehicle,
      brand,
      model,
      year,
      newcar,
      price,
      location,
      baseimage,
      images: groupimage,
      pending,
      description,
      details_car1,
      details_car2,
      details_car3
    });
    const DataStore=await DocVehicle.save();
    return DataStore;
  } catch (e) {
    throw e;
  } finally {
    await mongoose.connection.close();
  }
};

export {StoreCarPersonModel}
