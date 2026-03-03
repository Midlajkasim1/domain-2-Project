export interface IAdminService{
    listUsers():Promise<any>
    updateUser(id:number, userData:any):Promise<void>;
    deleteUser(id:number):Promise<void>;
}