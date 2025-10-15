import { RootState } from "../../store/main.store"
import { useSelector } from "react-redux"


export function setText(){

    const theme = useSelector((state: RootState) => state.theme.theme);

    if(theme===`light`){return `text-black`}
    else{return `text-white`}

    
}