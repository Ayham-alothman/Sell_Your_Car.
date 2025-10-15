import { RootState } from "../../store/main.store"
import { useSelector } from "react-redux"


export function setTheme(){

    const theme = useSelector((state: RootState) => state.theme.theme);

    if(theme===`light`){return `bg-white`}
    else{return `bg-black`}

    
}