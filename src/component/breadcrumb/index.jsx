import React,{Component} from 'react';
import {withRouter} from 'react-router-dom'
import {Breadcrumb} from 'antd';


class MyBreadCrumb extends Component{
    state = {
        menuKey:""
    };

    getBreadcrumb = (path) => {
        //
        let routeArr = path.split("/");
        routeArr.shift();
        let breadcrumbName1;
        let breadcrumbName2;
        if (routeArr[0] === "information") {
            breadcrumbName1 = "信息管理";
            if (routeArr[1] === "home") {
                breadcrumbName2 = "首页";
            } else if (routeArr[1] === "help") {
                breadcrumbName2 = "求助信息";
            } else if (routeArr[1] === "emergency") {
                breadcrumbName2 = "应急信息";
            } else if (routeArr[1] === "goods") {
                breadcrumbName2 = "资源信息";
            } else if (routeArr[1] === "epidemic") {
                breadcrumbName2 = "疫情信息";
            }
        }else if (routeArr[0] === "people") {
            breadcrumbName1 = "人员管理";
            if (routeArr[1] === "user") {
                breadcrumbName2 = "用户管理";
            } else if (routeArr[1] === "role") {
                breadcrumbName2 = "权限管理";
            } else if (routeArr[1] === "volunteer") {
                breadcrumbName2 = "志愿者管理";
            }
        } else if (routeArr[0] === "check") {
            breadcrumbName1 = "审核管理";
            if (routeArr[1] === "help") {
                breadcrumbName2 = "求助信息审核";
            } else if (routeArr[1] === "emergency") {
                breadcrumbName2 = "应急信息审核";
            } else if (routeArr[1] === "goods") {
                breadcrumbName2 = "资源信息审核";
            } else if (routeArr[1] === "epidemic") {
                breadcrumbName2 = "疫情信息审核";
            } else if (routeArr[1] === "volunteer") {
                breadcrumbName2 = "志愿者审核";
            }
        }else if (routeArr[0] === "statistical") {
            breadcrumbName1 = "数据统计";
            if (routeArr[1] === "help") {
                breadcrumbName2 = "求助信息统计";
            } else if (routeArr[1] === "emergency") {
                breadcrumbName2 = "应急信息统计";
            } else if (routeArr[1] === "goods") {
                breadcrumbName2 = "资源信息统计";
            } else if (routeArr[1] === "epidemic") {
                breadcrumbName2 = "疫情信息统计";
            } else if (routeArr[1] === "volunteer") {
                breadcrumbName2 = "志愿者统计";
            }
        }
        let breadcrumbName = [];
        breadcrumbName.push(breadcrumbName1);
        breadcrumbName.push(breadcrumbName2);
        // console.log(breadcrumbName);
        return breadcrumbName
    };

    render() {
        let path = this.props.location.pathname;
        const breadcrumbName = this.getBreadcrumb(path);
        // console.log(breadcrumbName);
        return(
            <Breadcrumb  separator=">" style={{ margin: '16px 0' , fontSize: 18}}>
                <Breadcrumb.Item key={breadcrumbName[0]}>{breadcrumbName[0]}</Breadcrumb.Item>
                <Breadcrumb.Item key={breadcrumbName[1]}><span style={{color: '#1890ff'}}>{breadcrumbName[1]}</span></Breadcrumb.Item>
            </Breadcrumb>
        )
    }
}

export default withRouter(MyBreadCrumb)