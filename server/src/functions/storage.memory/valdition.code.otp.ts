import {createClient} from 'redis';

const client = createClient({
    socket: {
      host: 'localhost',
      port: 6379
    }
  });
  

  
  const ValditionCodeOtp=async (phone:string,code:number)=>{
    try{
        await client.connect();
        const Dataphone=await client.get(phone);
        if(!Dataphone){throw {state:403,message:`the phone number do't found`}}
        const DataPhoneObj=JSON.parse(Dataphone);
        if(DataPhoneObj.code==code){return }
        if(DataPhoneObj.code!=code){throw {state:403,mesage:`incorect code`}}
        throw {state:400,message:`there issue in valditon code`}
         
    }
    catch(e){throw e }
    finally{await client.quit()}
  }  

  export {ValditionCodeOtp}