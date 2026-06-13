'use server'

import {loginSchema} from "@/app/schema/loginSchema";
import {loginApi} from "@/lib/api/authApi";
import { redirect } from 'next/navigation'
import {cookies} from "next/headers";

async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export async function loginAction(previousState: any, formData: FormData): Promise<any> {
  await delay(4000);
  console.log('loginAction formData previous state: ', previousState, ' formData: ', formData);
  
  const loginFormData = Object.fromEntries(formData);
  console.log('loginFormData: ', loginFormData);
  const validatedLoginForm = loginSchema.safeParse(loginFormData);
  
  let username = formData.get('username') ?? '';
  let password = formData.get('password') ?? '';
  
  let user = {
    username,
    password
  }
  
  if (!validatedLoginForm.success) {
    console.log('error: ', validatedLoginForm.error.flatten().fieldErrors);
    return {
      errors: validatedLoginForm.error.flatten().fieldErrors
    }
  } else {
    let redirectUrl = '/authentication/login';
    try {
      let authResult = await loginApi(user);
      console.log('authResult: ', authResult);
      
      const cookieStore = await cookies();
      if (authResult.token) {
        let redirectUrlFromCookie = await cookieStore.get('redirectUrl');
        if(redirectUrlFromCookie?.value)
        {
          redirectUrl= redirectUrlFromCookie?.value
        }
        else
        {
          redirectUrl= '/';
        }
        //console.log('redirectUrlFromCookie ',redirectUrlFromCookie);
        cookieStore.set('auth-token',authResult.token,{
          httpOnly:true,
        });
        cookieStore.set('login','true');
      }
    } catch (error) {
      console.log('Invalid login: ', error);
      return {
        errors: {
          username: 'Invalid username or password',
        },
      };
    } finally {
      redirect(redirectUrl);
    }
    return {
      success: 'Login Successful',
    }
  }
}

export async function logoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete('auth-token');
  cookieStore.delete('redirectUrl');
  cookieStore.delete('login');
  redirect('/authentication/login');
}