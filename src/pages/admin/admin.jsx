import React,{Component} from "react";
import { Layout} from 'antd';
import {Redirect, Route, Switch} from 'react-router-dom'
import LeftNav from "../../component/left-nav";
import Header from "../../component/header";
import MyBreadCrumb from "../../component/breadcrumb";
import Home from "../home/home";
import NotFound from "../warning/notFound";
import InformationHelp from "../information/help/help";
import InformationEmergency from "../information/emergency/emergency";
import InformationGoods from "../information/goods/goods";
import InformationEpidemicDetect from "../information/epidemic/epidemic-detect";
import User from "../people/user/user";
import Role from "../people/role/role";
import Volunteer from "../people/volunteer/volunteer";
import CheckHelp from "../check/help/help";
import CheckEmergency from "../check/emergency/emergency";
import CheckGoods from "../check/goods/goods";
import CheckEpidemicDetect from "../check/epidemic/epidemic-detect";
import CheckVolunteer from "../check/volunteer/volunteer";
import StatisticalHelp from "../statistical/help/help";
import StatisticalEmergency from "../statistical/emergency/emergency";
import StatisticalGoods from "../statistical/goods/goods";
import StatisticalEpidemicDetect from "../statistical/epidemic/epidemic-detect";
import StatisticalEpidemicMap from "../statistical/epidemic/epidemic-map";
import StatisticalVolunteer from "../statistical/volunteer/volunteer";
import memoryUtils from "../../utils/memoryUtils";
import LookHelp from "../statistical/help/lookHelp";


const { Footer, Sider, Content } = Layout;
/*
后台界面
 */

export default class Admin extends Component{
    state = {
        collapsed: false,
        menuKey: "",
        breadcrumbName1: "",
        breadcrumbName2: ""
    };

    /**
     *
     * @param value
     */
    handleChangeMenuKey = (value) => {
        // console.log(value);
        this.setState({
            menuKey: value
        },() => {})
    };

    onCollapse = collapsed => {
        this.setState({ collapsed });
    };


    render() {
        const user = memoryUtils.user;
        // console.log(user);
        if(!user || !user._id) {
            // 自动跳转到登陆(在render()中)
            return <Redirect to='/login'/>
        }
        return (

            <Layout style={{minHeight:'100vh'}}>
                <Header sendMenu={this.handleChangeMenuKey}></Header>
                <Layout>
                    <Sider
                        breakpoint="xl"
                        theme="light"
                        // collapsedWidth="0"
                        onBreakpoint={broken => {
                        }}
                        collapsible
                        collapsed={this.state.collapsed}
                        onCollapse={this.onCollapse}
                    >
                        <LeftNav collapsed={this.state.collapsed} menuKey={this.state.menuKey}/>
                    </Sider>
                    <Layout style={{ padding: '0 24px 24px' }}>
                        <MyBreadCrumb  menuKey={this.state.menuKey}/>
                        <Content  style={{
                                backgroundColor: '#fff',
                                // margin:20
                                // padding: 24,
                                // margin: 0,
                                // minHeight: 420,
                            }}
                        >
                            <Switch>
                                <Redirect exact from='/' to='/information/home'/>
                                <Redirect exact from='/information' to='/information/home'/>
                                <Redirect exact from='/people' to='/people/user'/>
                                <Redirect exact from='/check' to='/check/help'/>
                                <Redirect exact from='/statistical' to='/statistical/help/look'/>
                                <Route path='/information/home' component={Home}/>
                                <Route path='/information/help' component={InformationHelp}/>
                                <Route path='/information/emergency' component={InformationEmergency}/>
                                <Route path='/information/goods' component={InformationGoods}/>
                                <Route path='/information/epidemic/detect' component={InformationEpidemicDetect}/>
                                <Route path='/people/user' component={User}/>
                                <Route path='/people/role' component={Role}/>
                                <Route path='/people/volunteer' component={Volunteer}/>
                                <Route path='/check/help' component={CheckHelp}/>
                                <Route path='/check/emergency' component={CheckEmergency}/>
                                <Route path='/check/goods' component={CheckGoods}/>
                                <Route path='/check/volunteer' component={CheckVolunteer}/>
                                <Route path='/check/epidemic/detect' component={CheckEpidemicDetect}/>
                                <Route path='/statistical/help/look' component={LookHelp}/>
                                <Route path='/statistical/help/map' component={StatisticalHelp}/>
                                <Route path='/statistical/emergency' component={StatisticalEmergency}/>
                                <Route path='/statistical/goods' component={StatisticalGoods}/>
                                <Route path='/statistical/volunteer' component={StatisticalVolunteer}/>
                                <Route path='/statistical/epidemic/detect' component={StatisticalEpidemicDetect}/>
                                <Route path='/statistical/epidemic/map' component={StatisticalEpidemicMap}/>
                                <Route component={NotFound}/>
                            </Switch>
                        </Content>
                        <Footer style={{textAlign:'center' , color:'#cccccc'}}>Copyright&copy;2022 By Design Wang.Jing.Long. All Rights Reserved</Footer>
                    </Layout>
                </Layout>          
            </Layout>
        );
    }
}