import Cookies from "js-cookie";


export default function getAuthHeader(){
    const token = Cookies.get("jwt-authentication")
    return{
        headers: {Autherization: `Bearer ${token}`}
    }
}