import React,{Component} from 'react';
import './index.less'
import {Link,withRouter} from 'react-router-dom'
import {Menu,Icon} from "antd";
import menuList1 from "../../config/menuConfig1";
import PropTypes from "prop-types";
import menuList2 from "../../config/menuConfig2";
import menuList3 from "../../config/menuConfig3";
import menuList4 from "../../config/menuConfig4";
import memoryUtils from "../../utils/memoryUtils";
const SubMenu = Menu.SubMenu;
/*
左侧导航的组件
 */
class LeftNav extends Component{

    static propTypes = {
        collapsed: PropTypes.bool.isRequired,
    };

    /*
    判断当前登陆用户对item是否有权限
   */
    hasAuth = (item) => {
        const {key} = item;

        const menus = memoryUtils.user.role.role_menu;
        const username = memoryUtils.user.role_username;
        /*
        1. 如果当前用户是admin
        2. 如果当前item是公开的
        3. 当前用户有此item的权限: key有没有menus中
         */
        if(username==='admin' || menus.indexOf(key)!==-1) {
            return true
        } else if(item.children){ // 4. 如果当前用户有此item的某个子item的权限
            return !!item.children.find(child =>  menus.indexOf(child.key)!==-1)
        }
        return false
    };

    /*
  根据menu的数据数组生成对应的标签数组
  使用reduce() + 递归调用
  */
    getMenuNodes = (menuList) => {
        // 得到当前请求的路由路径
        const path = this.props.location.pathname;
        return menuList.reduce((pre, item) => {
            // 如果当前用户有item对应的权限, 才需要显示对应的菜单项
            if (this.hasAuth(item)) {
                // 向pre添加<Menu.Item>
                if(!item.children) {
                    pre.push((
                        <Menu.Item key={item.key}>
                            <Link to={item.key}>
                                <Icon type={item.icon} style={{ fontSize: '16px'}}/>
                                <span style={{ fontSize: '16px'}}>{item.title}</span>
                            </Link>
                        </Menu.Item>
                    ))
                } else {
                    // 查找一个与当前请求路径匹配的子Item
                    const cItem = item.children.find(cItem => path.indexOf(cItem.key)===0)
                    // 如果存在, 说明当前item的子列表需要打开
                    if (cItem) {
                        this.openKey = item.key
                    }
                    // 向pre添加<SubMenu>
                    pre.push((
                        <SubMenu
                            key={item.key}
                            title={
                                <span>
                                  <Icon type={item.icon} style={{ fontSize: '16px'}}/>
                                  <span style={{ fontSize: '16px'}}>{item.title}</span>
                                </span>
                            }
                        >
                            {this.getMenuNodes(item.children)}
                        </SubMenu>
                    ))
                }
            }
            return pre
        }, [])
    };

    /*
    在第一次render()之前执行一次
    为第一个render()准备数据(必须同步的)
     */
    componentWillMount() {
        this.menuNodes = this.getMenuNodes(menuList1)
    }

    /**
     *
     * @param path
     */
    updateMenu (path) {
        if (path.indexOf("/information") === 0) {
            memoryUtils.user.role_menu = menuList1;
            this.menuNodes = this.getMenuNodes(menuList1);
        }else if (path.indexOf("/people") === 0) {
            memoryUtils.user.role_menu = menuList2;
            this.menuNodes = this.getMenuNodes(menuList2);
        } else if (path.indexOf("/check") === 0) {
            memoryUtils.user.role_menu = menuList3;
            this.menuNodes = this.getMenuNodes(menuList3);
        }else if (path.indexOf("/statistical") === 0) {
            memoryUtils.user.role_menu = menuList4;
            this.menuNodes = this.getMenuNodes(menuList4);
        }
    }

    render() {
        //得到当前的请求路径
        let path = this.props.location.pathname;
        this.updateMenu(path);
        const openKey = this.openKey;
        //得到需要打开菜单项的key
        if (path.indexOf("/information/emergency") === 0) {
            path = "/information/emergency";
        }
        if (path.indexOf("/check/emergency") === 0) {
            path = "/check/emergency";
        }
        // if (memoryUtils.user.role_menu.indexOf(path) === -1) {
        //     path="/notfoundPage"
        // }
        /*if (path.indexOf("/information/epidemic/detect") === 0) {
            path = "/information/epidemic";
        }
        if (path.indexOf("/check/epidemic/detect") === 0) {
            path = "/check/epidemic";
        }
        if (path.indexOf("/statistical/epidemic/detect") === 0) {
            path = "/statistical/epidemic";
        }*/
        /*if (path.indexOf("/attend/record") === 0) {
            path = "/attend/record";
        }*/

        return(
            <div  className="left-nav">
                <Menu
                    selectedKeys={[path]}
                    defaultOpenKeys={[openKey]}
                    mode="inline"
                >
                    {
                        this.menuNodes
                    }

                </Menu>
            </div>
        )
    }
}
/*
withRouter高阶组件：
包装非路由组件，返回一个新的组件
新的组件会向非路由组件传递三个属性： history/location/math
 */
export default withRouter(LeftNav)