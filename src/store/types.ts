export interface UserState {
    userId: number;
    token: string;
    roleId: number;
    roles: string[] | null;
    loginName:string
    userName: string;
    nickName: string;
    avatar: string;
    exp:number,
    expires?:Date,
  }