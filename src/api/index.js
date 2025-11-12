/*
要求： 能根据接口文档定义接口请求
包含应用中所有接口请求函数的模块
每个函数的返回值都是promise
 */

import ajax from "./ajax"
// const BASE = '/int';
const BASE = '/api';

//#########################
//###### 用户模块 #########
//#########################
//用户登陆接口
// export const reqUserLogin = (userStr) => ajax( BASE+'/user/login', {userStr}, 'POST');

export const reqUserLogin = (user_username, user_password) => ajax( BASE+'/user/login', {user_username, user_password}, 'POST');
//获取用户接口
export const reqGetUsers = () => ajax(BASE + '/user/query',{}, 'GET');

//获取用户接口
export const reqGetUsersByUserName = (user_name) => ajax(BASE + '/user/queryByName',{user_name}, 'GET');

//新增用户接口
export const reqAddUser = (user_username, user_password, user_name, user_email, user_phone, role_id) => ajax(BASE + '/user/create',{user_username, user_password, user_name, user_email, user_phone, role_id}, 'POST');

//修改用户接口
export const reqUpdateUser = (_id, user_username, user_name, user_email, user_phone, role_id) => ajax(BASE + '/user/update',{_id, user_username,  user_name, user_email, user_phone, role_id}, 'POST');

//删除用户接口
export const reqDeleteUser = (_id) => ajax(BASE + '/user/delete?_id=' + `${_id}`,{}, 'DELETE');

//#########################
//###### 角色模块 #########
//#########################
//获取角色接口
export const reqGetRoles = () => ajax(BASE + '/role/query', {}, 'GET');

//新增角色接口
export const reqAddRole = (role_name) => ajax(BASE + '/role/create', {role_name}, 'POST');

//修改角色接口
export const reqUpdateRole = (_id, role_name, role_menu, auth_name, auth_time) => ajax(BASE + '/role/update', {_id, role_name, role_menu, auth_name, auth_time}, 'POST');

//删除角色接口
export const reqDeleteRole = (_id) => ajax(BASE + '/role/delete?_id='+ `${_id}`,{}, 'DELETE');

//#########################
//###### 志愿者模块 ########
//#########################
//获取志愿者接口
export const reqGetVolunteers = () => ajax(BASE + '/volunteer/query', {}, 'GET');

//新增志愿者接口
export const reqAddVolunteer = (volunteer_name, volunteer_phone, volunteer_address) => ajax(BASE + '/volunteer/create', {volunteer_name, volunteer_phone, volunteer_address}, 'POST');

//修改志愿者接口
export const reqUpdateVolunteer = (_id, volunteer_name, volunteer_phone, volunteer_address) => ajax(BASE + '/role/update', {_id, volunteer_name, volunteer_phone, volunteer_address}, 'POST');

//删除志愿者接口
export const reqDeleteVolunteer = (_id) => ajax(BASE + '/volunteer/delete?_id='+ `${_id}`,{}, 'DELETE');

//#########################
//###### 审核模块   ########
//#########################
//获取审核信息接口
export const reqGetChecksByCheckType = (check_type) => ajax(BASE + '/check/queryByCheckType?check_type='+ `${check_type}`, {}, 'GET');

//更新审核信息接口
export const reqUpdateCheck = (_id, check_people, check_status, check_text, check_time) => ajax(BASE + '/check/update', {_id, check_people, check_status, check_text, check_time}, 'POST');

//修改求助信息紧急度
export const reqUpdateHelpUrgency = (_id, urgency) => ajax(BASE + '/help/update', {_id, urgency}, 'POST');

//修改应急信息紧急度
export const reqUpdateEmergencyUrgency = (_id, urgency) => ajax(BASE + '/emergency/update', {_id, urgency}, 'POST');


//#########################
//#####  求助信息模块  #####
//#########################
//获取求助信息接口
export const reqGetHelpInformation = () => ajax(BASE + '/help/query',{}, 'GET');

//根据
export const reqGetHelpInformationByType = (help_type) => ajax(BASE + '/help/query?help_type=' + `${help_type}`,{help_type}, 'GET');

//更新求助信息接口
export const reqUpdateHelpState = (_id, help_state) => ajax(BASE + '/help/update', {_id, help_state}, 'POST');

//#########################
//#####  应急信息模块  #####
//#########################
//获取应急信息接口
export const reqGetEmergencyInformation = () => ajax(BASE + '/emergency/query',{}, 'GET');

//根据
export const reqGetEmergencyInformationByType = (emergency_type) => ajax(BASE + '/emergency/query?emergency_type=' + `${emergency_type}`,{emergency_type}, 'GET');

//添加应急信息接口
export const reqAddEmergency = (emergency_title, emergency_type, emergency_context) => ajax(BASE + '/emergency/create', {emergency_title, emergency_type, emergency_context}, 'POST');

//更新应急信息接口
export const reqUpdateEmergency = (_id, emergency_title, emergency_type, emergency_context) => ajax(BASE + '/emergency/update', {_id, emergency_title, emergency_type, emergency_context}, 'POST');

//删除应急信息接口
export const reqDeleteEmergency = (_id) => ajax(BASE + '/emergency/delete?' + `_id=${_id}`, {_id} , 'DELETE');
//#########################
//#####  资源信息模块  #####
//#########################
//获取资源信息接口
export const reqGetGoodsInformation = () => ajax(BASE + '/goods/query',{}, 'GET');

//根据
export const reqGetGoodsInformationByType = (goods_type) => ajax(BASE + '/emergency/query?goods_type=' + `${goods_type}`,{goods_type}, 'GET');

//新增资源接口
export const reqAddGoodsInformation = (goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people) => ajax(BASE + '/goods/create', {goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people}, 'POST');

//修改资源接口
export const reqUpdateGoodsInformation = (_id, goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people) => ajax(BASE + '/goods/update' ,{_id, goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people}, 'POST');


//删除资源接口
export const reqDeleteGoodsInformation = (_id) => ajax(BASE + '/goods/delete?_id' + `${_id}`, {_id}, 'DELETE');

//#########################
//#### 核算检测信息模块  ####
//#########################
//获取核算检测信息接口
export const reqGetEpidemicDetect = () => ajax(BASE + '/epidemic/query',{}, 'GET');

//根据
export const reqGetEpidemicDetectByName = (epidemic_name) => ajax(BASE + '/emergency/queryByEpidemicName?epidemic_name=' + `${epidemic_name}`,{epidemic_name}, 'GET');

