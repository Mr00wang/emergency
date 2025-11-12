/*
能发送异步ajax请求的函数模块
封装axios库
函数返回值是promise对象
1.优化：统一处理异常
    在外层包一个自己创建的promise对象
    在请求出错时，不reject（error）， 而是显示错误提示
2.优化2： 异步得到不是response，而是response.data
            在请求成功resolve时：resolve(response.data)
 */
import axios from 'axios'
import {message} from "antd";
import memoryUtils from "../utils/memoryUtils";
import { createBrowserHistory } from 'history'
const history = createBrowserHistory();

axios.defaults.headers.common['token'] = memoryUtils.user.token;
// 添加全局响应拦截器
axios.interceptors.response.use(
    function (response) {
        const serverResponse = response;
        const {meta} = serverResponse.data;
        console.log('serverResponse', serverResponse);
        console.log(meta.state);
        // 兼容老接口返回值
        if (!meta.state) {
            return serverResponse;
        }
        if (meta.state === 401) {
            message.warning('请先登录');
            // toLoginPage();
            return Promise.reject(serverResponse)
        } else if (meta.state === 403) {
            message.error('无权访问');
            history.push('/login');
            return Promise.reject(serverResponse)
        } else if (meta.state === 500) {
            message.error('服务器错误，请重试');
            return Promise.reject(serverResponse);
        }
        return serverResponse;
    }
   /* function (error) {
        // 对响应错误做点什么
        return Promise.reject(error);
    },*/
);
export default function

    ajax(url, data={}, type='GET') {
    // console.log(JSON.stringify(data));
    return new Promise((resolve, reject) => {
        let promise;
        if(type === 'GET') {
            promise = axios.get(url, {
                params: data,
                headers: {'token' : memoryUtils.user.token}
            })
        } else if (type === 'POST'){ // POST请求
            console.log("post");
            promise = axios.post(url, data, {
                headers: {'token' : memoryUtils.user.token}
            });
        } else if (type === 'DELETE'){
            console.log("delete");
            promise = axios.delete(url, {
                params: data,
                headers: {'token' : memoryUtils.user.token}
            });
        }
        promise.then(response => {
            resolve(response.data)
        }).catch(error => {
            message.error('请求出错了: ' + error.message)
            reject(error.message);
        })
    });
}






