<!-- <script lang="ts">
import { defineComponent, PropType,nextTick } from 'vue'
export default defineComponent({
  name:'rightTools'
})
</script> -->
<script lang="ts" setup>
import { useUserStore } from "@/store/user"
import { expertPwd } from "@/utils/ui/RegExp";
import { Md5 } from 'ts-md5'
import jsSha256 from 'js-sha256'
import { reactive, ref } from "vue"
import { editUserPwd,userLogout } from "@/api/base/user";
import { message, Modal } from "@/utils/ui";
const store = useUserStore()
const initPwdShow = ref<boolean>(false)
const initFormRef = ref()
const initform =reactive({
    oldPassword:"",
    newPassword:"",
    newPassword1:"",
})
const {loginName,userId} =store.user
let validPwd = async (rule: any, value: string) => {
    console.log('---',rule,value)
    if (value === '') {
         return Promise.reject('请输入登录密码');
    }else if(!expertPwd.test(value)){
        return Promise.reject('登录密码必须8位包含【数字、字母和字符】');
    }else {
    
    return Promise.resolve();
    }
};
const pwdRules = {
    oldPassword: [
        { required: true,validator: validPwd, trigger: 'blur'},
    ],
    newPassword: [
        { required: true,validator: validPwd, trigger: 'blur'},
    ],
}

function handleOk(){
    if(initform.newPassword !== initform.newPassword1){
        message.warning("新密码两次输入不一致！")
        return
    }
    initFormRef.value.validate().then(()=>{
        let params = JSON.parse(JSON.stringify(initform))
        params.oldPassword = passwdEnc(params.oldPassword, loginName)
        params.newPassword = passwdEnc(params.newPassword, loginName)
        editUserPwd({...params,userId}).then(res=>{
            store.fedLogoutAction()
            message.success('修改密码成功，请重新登录');
            setTimeout(() => {
						location.reload()
                    }, 1000)
        })
    })
}

function handleCancel(){
    initFormRef.value.resetFields()
    initPwdShow.value=false
}
function passwdEnc(pwd:string, loginName:string){
        let sha256 = jsSha256.sha256 //引入sha256库
        let MD5PWD = Md5.hashStr(pwd) + loginName
        let pwdEnc = sha256(MD5PWD)
        return pwdEnc
}
function resetPwd(){
    initPwdShow.value=true
}

function logout(){
    Modal.confirm({
            title: '确定退出用户？',
            onOk() {
                userLogout({}).then(()=>{
                    store.fedLogoutAction()
                    message.success('退出成功');
                    location.reload()
                })
            },
        });
    }
</script>
<template>
     <div>
        <el-dropdown class="user-box">   
            <cu-button round iconName="admin" size="default">
                {{store.user.userName}}
                 <el-icon class="el-icon-right"><ArrowDown /></el-icon>
            </cu-button>
            <template #dropdown>
            <el-dropdown-menu>
                <el-dropdown-item icon="Lock" @click="resetPwd">
                    修改密码
                </el-dropdown-item>
                <el-dropdown-item icon="SwitchButton" @click="logout">
                    退 出
                </el-dropdown-item>
            </el-dropdown-menu>
            </template>
        </el-dropdown>
        <el-dialog
            width="500px"
            title="修改密码"
            v-model="initPwdShow"
            >
                <el-form
                label-width="100px"
                :model="initform"
                :rules="pwdRules"
                ref="initFormRef"
                >
                    <el-form-item name="oldPassword" label="原密码">
                        <el-input
                            prefix-icon="Lock" show-password
                            type="password" 
                            placeholder="请输入原密码"
                            v-model="initform.oldPassword"
                        /> 
                    </el-form-item>
                    <el-form-item name="newPassword" label="新密码">
                        <el-input
                            prefix-icon="Lock" 
                            type="password" 
                            :show-password="true"
                            placeholder="请输入新密码"
                            v-model="initform.newPassword"
                        /> 
                    </el-form-item>
                    <el-form-item name="newPassword1" label="确认密码">
                        <el-input
                            prefix-icon="Lock"
                            type="password" 
                            :show-password="true"
                            placeholder="请重新输入新密码"
                            v-model="initform.newPassword1"
                        /> 
                    </el-form-item>
                </el-form>
                <template #footer>
                    <span class="dialog-footer">
                        <cu-button @click="handleCancel">取消</cu-button>
                        <cu-button type="primary" @click="handleOk" name="baseUser:chPwd">确定</cu-button>
                    </span>
                </template>
            </el-dialog>
     </div>
</template>

<style lang="less" scoped>
.user-box{
//   position: absolute;
//   right: 20px;
//   top: 10px;
  color: #fff;
  line-height: 20px;
  text-align: center;
}
</style>