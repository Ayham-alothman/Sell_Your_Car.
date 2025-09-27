import {createClient} from 'redis';

const client = createClient({
    socket: {
      host: 'localhost',
      port: 6379
    }
  });
  

  
  const StorageSignupdata=async (name:string,phone:string,password:string,code:number)=>{
    try{
        await client.connect();
        const dataUser={data:{name,phone,password},code:code};
        await client.setEx(phone,3600,JSON.stringify(dataUser));
        console.log(code);
        return
        
    }
    catch(e){throw e }
    finally{await client.quit()}
  }  

  export {StorageSignupdata}