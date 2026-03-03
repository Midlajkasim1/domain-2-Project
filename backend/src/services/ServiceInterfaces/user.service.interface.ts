export interface IAuthResponse {
    user:{
        id:string | number;
        name: string;
        email:string;
        role:string

    },
}

export interface IUserService {
    register(user:any): Promise<IAuthResponse>;
    login(email:string,password:string): Promise<IAuthResponse>; 
}