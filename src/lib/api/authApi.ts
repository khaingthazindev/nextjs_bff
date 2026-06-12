import {Movie} from "../../app/types/movies";
import axiosInstance from "../../app/axiosInstance";
import {LoginFormValue} from "@/app/schema/loginSchema";

export async function loginApi(user:any)
{
  const loginResponse = await axiosInstance.post<any>(`/api/auth/login`,user);
  let result = await loginResponse.data;
  //console.log('Login result ',result);
  return result;
}