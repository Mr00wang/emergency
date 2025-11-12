import React,{Component} from "react";
import logo from "../../assets/logo.png"
import {Redirect} from "react-router-dom"
import {Input, Form, Button, Tooltip, message} from 'antd';
import {UserOutlined, InfoCircleOutlined, LockOutlined} from '@ant-design/icons';
import JSEncrypt from 'jsencrypt';
import LinkButton from "../../component/link-button";
import memoryUtils from "../../utils/memoryUtils";
import storageUtils from "../../utils/storageUtils";
import './index.less'
import {reqUserLogin} from "../../api";
const Item = Form.Item; //不能写在import之前
const encrypt = new JSEncrypt();
 
/*
登陆组件
 */

class Login extends Component{

    handleSubmit = (event) =>{
        //阻止事件的默认行为
        event.preventDefault();

        //对所有表单字段进行校验
        this.props.form.validateFields(async (err, values) => {
            if (!err) {
                //加密
                // 你的 Pubic Key
                const key = `
                    -----BEGIN PUBLIC KEY-----
                    MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC5DG9KNF11JTAKyZ5dRK/yD6JU
                    ZVGRRN+Wv3mKelSFJ0XJX4mFBOblIG/oNBxc+k8oHnsJZuIuQYzYpiumUqJEIIl7
                    lO3hVePgMO4gZXWV3Gki9oJUvuPXGes/Xmsl75rZRzCorDi04dSEDcXF8eJA+sQ2
                    +JvJ2WQG43ovTJQK1QIDAQAB
                    -----END PUBLIC KEY-----
                `;
                encrypt.setPublicKey(key);
                let {user_username, user_password} = values;
                // const user_password = encrypt.encrypt(password);
                // 请求登陆
                // console.log(passwordSecret);
                // if (username === "admin" && password === "12345678") {
                //     const user = {"username":"admin","password":12345678};
                //     memoryUtils.user = user;
                //     storageUtils.saveUser(user);
                //     this.props.history.replace("/home");
                // }
                // const {username, password} = values;
                // const user= {user_username, user_password};
                // console.log(user);
                // const userStr = JSON.stringify(user);
                const userRight = encrypt.encrypt(user_password);
                // console.log(userRight);
                const request = await reqUserLogin(user_username, userRight);
                const {meta} = request;
                console.log(request);
                if (meta.state === 200) {
                    // 提示登陆成功
                    message.success(meta.msg);
                    const user = request.data;
                    const {token} = request;
                    user["token"] = token;
                    // console.log(user);
                    const {role} = user;
                    memoryUtils.user = user;
                    storageUtils.saveUser(user);
                    //跳转第一个路由
                    const path = role.role_menu[0];
                    this.props.history.replace(path === "all" ? role.role_menu[1] : path);
                }else {
                    // 提示错误信息
                    message.error(meta.msg);
                }
            }else{
                console.log("校验失败！")
            }
        });
    };


    render() {
        //如果用户已经登陆，自动跳转到管理界面
        const user = memoryUtils.user
        if(user && user.id) {
            return <Redirect to='/information/home'/>
        }
        const form = this.props.form;
        const {getFieldDecorator} = form;
        return(
            <div className="login">
                <div className="login-header">
                    <img src={logo} alt="logo"/>
                    <h1>应急信息共享服务系统</h1>
                </div>
                <div className="login-content">
                    <h2>用户登陆</h2>
                    <Form  onSubmit={this.handleSubmit} className="login-form">
                        <Item>
                            {
                                getFieldDecorator('user_username', {//配置对象：属性名是特定一些名称
                                    //声明式验证，直接使用别人定义好的验证规则进行验证
                                    /* rules:[
                                         {
                                             validator: this.validateUser
                                         }
                                     ],*/
                                    rules: [
                                        {required: true, whitespace: true, message: '用户名必须输入'},
                                        {min: 3, message: '用户名至少3位'},
                                        {max: 12, message: '用户名最多12位'},
                                        //{ pattern: /^[a-zA-Z0-9_]+$/, message: '用户名必须是英文、数字或下划线组成' },
                                    ],
                                    // initialValue: 'admin' //指定初始值
                                })(
                                    <Input
                                        placeholder="用户名"
                                        prefix={<UserOutlined className="site-form-item-icon"/>}
                                        suffix={
                                            <Tooltip title="注册时唯一的用户名">
                                                <InfoCircleOutlined style={{color: 'rgba(0,0,0,.45)'}}/>
                                            </Tooltip>
                                        }
                                    />
                                )
                            }
                        </Item>
                        <Item>
                            {
                                getFieldDecorator('user_password', {//配置对象：属性名是特定一些名称
                                    //声明式验证，直接使用别人定义好的验证规则进行验证
                                    rules: [
                                        {required: true, whitespace: true, message: '密码必须输入'},
                                        {min: 4, message: '密码至少5位'},
                                        // {max: 12, message: '用户名最多12位'},
                                        //{ pattern: /^[a-zA-Z0-9_]+$/, message: '用户名必须是英文、数字或下划线组成' },
                                    ],
                                    // initialValue: 'admin' //指定初始值
                                })(
                                    <Input
                                        prefix={<LockOutlined/>}
                                        type="password"
                                        placeholder="密码"
                                        suffix={
                                            <Tooltip title="8-16位密码">
                                                <InfoCircleOutlined style={{color: 'rgba(0,0,0,.45)'}}/>
                                            </Tooltip>
                                        }
                                    />
                                )
                            }
                        </Item>

                        <Item>
                            <Button type="primary" id="login" onClick={this.handleSubmit} className="login-form-button">
                                登  陆
                            </Button>
                        </Item>
                        <Item>
                            <div>
                                <LinkButton>忘记密码？</LinkButton>
                                {/*<LinkButton onClick={this.register}>没有账号？</LinkButton>*/}
                            </div>

                        </Item>
                    </Form>
                </div>
                <div className="login-bottom">
                    <div>Copyright&copy;2022 By Design Wang.Jing.Long. All Rights Reserved</div>
                </div>
            </div>
        )
    }
}
// export default Form.create(Login);
const  WrapLogin = Form.create()(Login);
export default WrapLogin


