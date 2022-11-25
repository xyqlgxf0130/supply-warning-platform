<script setup lang="ts">
import { ref, reactive, onMounted, onUpdated, onUnmounted, UnwrapRef } from "vue";
import { useUserStore } from '@/store/user'
import { useRouter } from 'vue-router'
import { Md5 } from 'ts-md5'
import jsSha256 from 'js-sha256'
import type { FormInstance, FormRules } from 'element-plus'
import { expertPwd } from "@/utils/ui/RegExp"
import { initUserPwd } from "@/api/base";
import { message, Modal } from "@/utils/ui";
// import { editUserPwd } from "@/api/base/user";


interface formstate {
    loginName: string,
    password: string,
    inputpassword: string,
    vcode:string
}
const formRef = ref<FormInstance>()
const store = useUserStore()
const route = useRouter()
const initPwdShow = ref<boolean>(false)
const initFormRef = ref()
const form: UnwrapRef<formstate> = reactive({
    loginName: "",
    inputpassword: "",
    password: "",
    vcode : "",
})
const initform = reactive({
    loginName: "",
    oldPassword: "",
    newPassword: "",
    newPassword1:'',
})

let validPwd = async (rule: object, value: string) => {
    if (value === '') {
        return Promise.reject('请输入登录密码');
    } else if (!expertPwd.test(value)) {
        return Promise.reject('登录密码必须8位包含【数字、字母和字符】');
    } else {

        return Promise.resolve();
    }
};
let validateValidCode = async (rule: object, value: string) => {
    if (value !== chkCode.value) {
        return Promise.reject('验证码错误！');
    } 
    return Promise.resolve();
    
};

const rules = reactive({
    inputpassword: [
        { required: true, trigger: 'blur', message: '请输入登录密码' },
    ],
    loginName: [
        { required: true, trigger: 'blur', message: '请输入登录账号' }
    ],
    vcode: [{required: true, trigger: 'blur', message: '请输入验证码'},
            {required: true, trigger: 'blur', validator: validateValidCode}],
})

const initRules = reactive({
    oldPassword: [
        { required: true, validator: validPwd, trigger: 'blur' },
    ],
    newPassword: [
        { required: true, validator: validPwd, trigger: 'blur' },
    ],
    newPassword1: [
        { required: true, validator: validPwd, trigger: 'blur' },
    ],
})


async function editFormChange(formEl: FormInstance | undefined) {
    if (typeof formEl == "undefined") return
    await formEl.validate((valid, fields) => {
        if (valid) {
            let values: formstate = form
            let password = passwdEnc(values.inputpassword, values.loginName)
            store.loginAction({
                password: password,
                loginName: values.loginName
            }).then(() => {
                setTimeout(() => {
                    route.push('/')
                }, 1000)
            }).catch(err => {
                if (err.code == "21001") {
                    initform.loginName = form.loginName
                    // console.log("=====init pwd=====>", initPwdShow)
                    initPwdShow.value = true
                }
            })
        }
    })
}

function handleOk() {
    // if(initform.newPassword !== initform.newPassword1){
    //     message.warning("新密码两次输入不一致！")
    //     return
    // }
    initFormRef.value.validate().then(() => {    
        let params = JSON.parse(JSON.stringify(initform))
        params.oldPassword = passwdEnc(params.oldPassword, params.loginName)
        params.newPassword = passwdEnc(params.newPassword, params.loginName)  
        console.log("首次改密码===========",)
        // 首次改密码
        initUserPwd(params).then(res => {
            initFormRef.value.resetFields()
            initPwdShow.value = false
            form.inputpassword = ""
        })
    })
}

function handleCancel() {
    initform.loginName = ''
    initPwdShow.value = false
}
function passwdEnc(pwd: string, loginName: string) {
    let sha256 = jsSha256.sha256 //引入sha256库
    let MD5PWD = Md5.hashStr(pwd) + loginName
    let pwdEnc = sha256(MD5PWD)
    return pwdEnc
}

const identifyCodes = "1234567890"
let chkCode = ref('')
function randomNum(min:number, max:number) {
    return Math.floor(Math.random() * (max - min) + min);
}

function makeCode(len:number) {
    let identifyCode = ''
    for (let i = 0; i < len; i++) {
        identifyCode += identifyCodes[randomNum( 0, identifyCodes.length)];
    }
    chkCode.value = identifyCode
    console.log('chkCode.value====>', chkCode.value)
    return identifyCode
}
makeCode(4)

</script>

<template>
    <div class="login-body">
        <div class="bg-1"></div>
        <div class="bg-2"></div>
        <el-row class="content">
            <el-col :span="8" :offset="4" class="content-lt">
                <div class="lt-bg"></div>
            </el-col>
            <el-col :span="12" class="content-rt">
                <div class="login-box">
                    <div class="title">农村医疗互助平台</div>
                    <el-form :model="form" :rules="rules" ref="formRef">
                        <el-form-item prop="loginName">
                            <el-input placeholder="请输入登录账号" 
                                    prefix-icon="User"
                                    v-model="form.loginName">
                            </el-input>
                        </el-form-item>
                        <el-form-item prop="inputpassword">
                            <el-input placeholder="请输入登录密码" 
                                prefix-icon="Lock" show-password
                                v-model="form.inputpassword" 
                                @keyup.enter="editFormChange(formRef)"
                                type="password" />
                        </el-form-item>
                        <el-form-item prop="vcode">
                            <div style="display:flex;">     
                                <div>                                
                                    <el-input placeholder="请输入验证码" 
                                        v-model="form.vcode" 
                                        @keyup.enter="editFormChange(formRef)" />
                                </div>                                                        
                                <code-image :code="chkCode" @click="makeCode(4)"></code-image>                            
                            </div>
                        </el-form-item>
                        <el-form-item>
                            <el-button type="primary" class="sub-btn" @click="editFormChange(formRef)">
                                登录
                            </el-button>
                        </el-form-item>
                    </el-form>

                </div>

            </el-col>
        </el-row>
        <el-dialog title="初始化密码" v-model="initPwdShow"  :before-close="handleCancel">
            <el-form :model="initform" :rules="initRules" ref="initFormRef">
                <el-form-item prop="oldPassword" label="原密码">
                    <el-input type="password" placeholder="请输入原密码" prefix-icon="Lock" 
                            v-model="initform.oldPassword" />
                </el-form-item>
                <el-form-item prop="newPassword" label="新密码">
                    <el-input type="password" placeholder="请输入新密码" prefix-icon="Lock" show-password
                                 v-model="initform.newPassword" />
                </el-form-item>    
                <el-form-item prop="newPassword1" label="新密码">
                    <el-input type="password" placeholder="再次输入新密码" prefix-icon="Lock" v-model="initform.newPassword1" />
                </el-form-item>
            </el-form>
            <template #footer>
                    <span class="dialog-footer">
                        <el-button @click="handleCancel">取消</el-button>
                        <el-button type="primary" @click="handleOk"
                        >确定</el-button
                        >
                    </span>
                </template>
        </el-dialog>

    </div>
</template>

<style lang="less" scoped>
.login-body {
    width: 100vw;
    height: 100vh;
    background: url("../assets/images/loginbody-ltbg.png");
    background-repeat: no-repeat;
    background-size: 100% 100%;

    .content {
        width: 1080px;
        height: 100vh-20;
        background: #FFFFFF;
        box-shadow: -5px 9px 21px 3px rgba(0, 0, 0, 0.27);
        border-radius: 18px;
        //position: absolute;
        // left: 50%;
        // top: 50%;
        // margin-top: -385px;
        // margin-left: -540px;
        position: relative;
        margin: 0px auto;
        top: 60px;

        .content-lt {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;

            .lt-bg {
                background: url("../assets/images/loginbox-bg.png");
                background-repeat: no-repeat;
                background-size: 100% 100%;
                width: 330px;
                height: 260px;
            }
        }

        .content-rt {
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;

            .login-box {
                width: 350px;
                height: 300px;

                .title {
                    height: 40px;
                    font-size: 28px;
                    font-weight: 600;
                    color: #333333;
                    line-height: 40px;
                    text-align: center;
                    margin-bottom: 32px;
                }

                .sub-btn {
                    width: 100%;
                    height: 50px;
                    background-color: #319C8B;
                    box-shadow: -1px 6px 11px -4px rgba(0, 0, 0, 0.5);
                    border-radius: 26px;
                    font-size: 22px;
                    font-family: PingFangSC-Medium, PingFang SC;
                    border: none;
                }

                :deep(.ant-input) {
                    border-color: #319C8B;
                    border-radius: 18px;
                    height: 36px;
                }

                .other-box {
                    height: 200px;
                    margin-top: 20px;

                    .other-title {
                        text-align: center;
                        font-weight: 400;
                        position: relative;
                        height: 40px;
                        line-height: 40px;
                        font-size: 18px;
                        font-weight: 600;

                        &::after {
                            width: 100px;
                            height: 1px;
                            background-color: #319C8B;
                            content: "";
                            position: absolute;
                            left: 0;
                            top: 20px;
                        }

                        &::before {
                            width: 100px;
                            height: 1px;
                            background-color: #319C8B;
                            content: "";
                            position: absolute;
                            right: 0;
                            top: 20px;
                        }
                    }

                    .other-loginbtn {
                        width: 100%;
                        margin-top: 30px;
                        display: flex;
                        align-items: center;
                        justify-content: center;

                        .wechat {
                            background-repeat: no-repeat;
                            background-size: 100% 100%;
                            background: url("../assets/images/login-wechat.png");
                            width: 52px;
                            height: 52px;
                            border-radius: 50%;

                        }
                    }
                }
            }

        }
    }
}
</style>