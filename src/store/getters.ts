//import { stat } from "node:fs/promises"

const getters = {
    user:(state:any)=>{return state.user},
    app:(state:any)=>{return state.app},  
    token:(state:any)=>{return state.token}, 
}
export default getters
