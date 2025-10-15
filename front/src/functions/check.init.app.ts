import { Storage } from "../internal.storage/storage.main";

const CheckInitApp=()=>{
    const InitApp=Storage.GetElement(`initapp`);
    console.log(`show value in fun => check init app is ${InitApp}`);
    return InitApp;
}

export {CheckInitApp}