import { login } from '@/api/base'
import Storage from '@/utils/Storage'
import {UserState} from './types'
import jwt_decode from 'jwt-decode'
import { defineStore  } from "pinia"
import tokenStorage from '@/utils/cookie'
// state
const _user = tokenStorage.getAdminUser() // Storage.getItem('admin_user')

export const useUserStore = defineStore({
        //   namespaced: true,
        id:'user',
        state:()=>{
            return{
                user: _user ? JSON.parse(_user) : {} as UserState,
            }
          },
        //   mutations,
        actions:{
              /**
             * 用户名登录
             * @param commit
             * @param params
             * @returns {Promise<any>}
             */
             loginAction(params:any){
                return new Promise(async (resolve, reject) => {
                   
                    login<{refToken:string;token:string}>(params).then((data)=>{
                        this.setAccessTokenAction(data.token)
                        this.setRefreshTokenAction(data.refToken)
                        let userInfo:UserState=jwt_decode(data.token)
                        const expires:Date = new Date(jwt_decode<{exp:number}>(data.refToken).exp*1000)
                        const tokenExp:Date = new Date(jwt_decode<{exp:number}>(data.token).exp*1000)
                        console.log('login====>',tokenExp, expires, )

                        this.setUserInfo({...userInfo,expires})
                        resolve(data)
                    }).catch(err=>{
                        reject(err)
                    })
                    
                })
            },
              /**
             * 更新用户信息
             * @param commit
             * @param userInfo
             */
            setUserInfo( userInfo:UserState) {
                this.user = userInfo
				tokenStorage.setAdminUser(JSON.stringify(userInfo))
            },
            /**
             * 设置访问令牌
             * @param commit
             * @param token
             */
            setAccessTokenAction( token:string) {
                // const expires = new Date(jwt_decode<{exp:number}>(token).exp * 1000)
				tokenStorage.setAccessToken(token)
            },
            /**
             * 设置刷新令牌
             * @param commit
             * @param token
             */
            setRefreshTokenAction(token:string) {
                const expires = new Date(jwt_decode<{exp:number}>(token).exp * 1000)
                tokenStorage.setRefreshToken(token)
                // 同时延长用户信息失效时间
                const user = tokenStorage.getAdminUser()
               if(user)  tokenStorage.setAdminUser( JSON.stringify({...JSON.parse(user),expires}))
            },
            
            /**
             * 设置openId
             * @param commit
             * @param openId
             */
            setOpenId(openId:string){
                Storage.setItem('seller_open_id', openId)
            },
            /**
             * 前端退出
             * @param commit
             */
            fedLogoutAction: () => {
                // this.user={} as UserState
                Storage.removeItem('admin_user')
                Storage.removeItem('user')
				tokenStorage.removeToken()
                // Storage.removeItem('admin_access_token')
                // Storage.removeItem('access_token')
                // Storage.removeItem('admin_refresh_token')
                // Storage.removeItem('refresh_token')
            }
        }
    }
)
