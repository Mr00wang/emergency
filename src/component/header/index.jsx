import React,{Component} from 'react';
import './index.less'
import {Link, withRouter} from 'react-router-dom'
import {formateDate} from "../../utils/dateUtils";
import storageUtils from "../../utils/storageUtils";
import {Modal, message, Menu, Avatar, Dropdown, Icon, Badge, Button} from 'antd';
import logo from '../../assets/logo.png'
import headerMenuList from "../../config/headermenuConfig";
import memoryUtils from "../../utils/memoryUtils";
const SubMenu = Menu.SubMenu;
class Header extends Component{

    state = {
        currentTime: formateDate(Date.now()),//当前时间字符串
        menuKey:""
    };


    /*
    退出登陆
     */

    layout = () => {
        Modal.confirm({
            title: '确定退出吗？',
            onOk: () => {
                //console.log('OK');
                //删除保存的user数据
                storageUtils.removeUser();
                memoryUtils.user = {};

                //跳转到Login
                message.success('退出成功');
                this.props.history.replace('/login')
            }

        });
    };

    /**
     *
     * @param value
     */
    selectMenu = (item) => {
        // console.log(item);
        const {key} = item;
        // console.log(key);
        this.setState({
            menuKey: key
        });
        const {sendMenu} = this.props;
        sendMenu(key);
    };

    /*
  判断当前登陆用户对item是否有权限
   */
    hasAuth = (item) => {
        const {key, isPublic} = item;
        const menus = memoryUtils.user.role.role_menu;
        const username = memoryUtils.user.role_username;
        /*
        1. 如果当前用户是admin
        2. 如果当前item是公开的
        3. 当前用户有此item的权限: key有没有menus中
        */
        if(username==='admin' || menus.indexOf(key)!==-1) {
            return true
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
                                <Icon type={item.icon}/>
                                <span>{item.title}</span>
                            </Link>
                        </Menu.Item>
                    ))
                // } else {
                //     // 查找一个与当前请求路径匹配的子Item
                //     const cItem = item.children.find(cItem => path.indexOf(cItem.key)===0)
                //     // 如果存在, 说明当前item的子列表需要打开
                //     if (cItem) {
                //         this.openKey = item.key
                //     }
                //     // 向pre添加<SubMenu>
                //     pre.push((
                //         <SubMenu
                //             key={item.key}
                //             title={
                //                 <span>
                //                   <Icon type={item.icon}/>
                //                   <span>{item.title}</span>
                //                 </span>
                //             }
                //         >
                //             {this.getMenuNodes(item.children)}
                //         </SubMenu>
                //     ))
                }
            }
            return pre
        }, [])
    };

    /*
  在第一次render()之前执行一次
  为第一个render()准备数据(必须同步的)
   */
    componentWillMount () {
        this.menuNodes = this.getMenuNodes(headerMenuList);
    }

    render() {
        let path = this.props.location.pathname;
        if (path.indexOf("/information") === 0) {
            path = "/information";
        }else if (path.indexOf("/people") === 0) {
            path = "/people";
        } else if (path.indexOf("/check") === 0) {
            path = "/check";
        }else if (path.indexOf("/statistical") === 0) {
            path = "/statistical";
        }
        const menuHeaderDropDown = (
            <Menu>
                <Menu.Item key="message">
                    <Icon type="message"/>
                    我的消息
                </Menu.Item>
                <Menu.Item key="logout" onClick={this.layout}>
                    <span style={{ color: 'red' }}>
                      <Icon type="logout"/>
                      退出登录
                    </span>
                </Menu.Item>
            </Menu>
        );
        // const {username} = memoryUtils.user;
        return(
            <div className="header">
                <Link to="/information/home" className="top-nav-header">
                    <img src={logo} alt="logo"/>
                    <h1>{"应急信息系统"}</h1>
                </Link>
                 <div className="header-right">
                     <Button type='link' block>
                         <Icon type='question-circle' style={{ fontSize: '16px',  marginRight: 3}}/>
                         <span style={{ fontSize: '18px'}}>帮助</span>
                     </Button>
                     <Button type='link' block>
                         <Icon type='bug' style={{ fontSize: '16px',  marginRight: 3}}/>
                         <span style={{ fontSize: '18px', marginRight: 10}}>反馈</span>
                     </Button>
                     <Dropdown overlay={menuHeaderDropDown}>
                         <Badge>
                             <Avatar  size={40} src="https://wozhenhaokan.xyz:666/upload/image-1652073889021.jpg" style={{marginRight: 10, cursor: 'pointer'}}/>
                         </Badge>
                     </Dropdown>
                </div>
                <Menu
                    theme="light"
                    mode="horizontal"
                    style={{ lineHeight: '64px', width: '100%'}}
                    selectedKeys={[path]}
                    onSelect={(item) => {this.selectMenu(item)}}
                >
                    {
                        /*headerMenuList.map(item => {
                            return (
                                <Menu.Item key={item.key}>
                                    <Link to={item.key}>
                                        <Icon type={item.icon} style={{ fontSize: '18px'}}/>
                                        <span  style={{ fontSize: '16px'}}>{item.title}</span>
                                    </Link>
                                </Menu.Item>
                            )
                        })*/
                        this.menuNodes
                    }
                </Menu>
            </div>
        )
    }
}

export default withRouter(Header)