import mongoose, { connect } from "mongoose";
import { Vehicle } from "../../schema/vehicle.schema.model";

const StoreBusPersonModel = async (
  own: string,
  brand: string,
  model: string,
  year: number,
  price: number,
  location: string,
  baseimage: string,
  groupimage: string[],
  description: string,
  details_bus1: number,
  details_bus2: number,
  details_bus3: number
) => {
  const typevehicle = `bus`;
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
      details_bus1,
      details_bus2,
      details_bus3
    });
    const DataStore=await DocVehicle.save();
    return DataStore;
  } catch (e) {
    throw e;
  } finally {
    await mongoose.connection.close();
  }
};

export {StoreBusPersonModel}
