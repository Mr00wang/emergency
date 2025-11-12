import React, {Component} from "react";
import {Button, Card, Icon, List, message, Select, Tag} from "antd";
import {reqGetChecksByCheckType, reqGetEmergencyInformation, reqGetEmergencyInformationByType} from "../../../api";
import {formateDate} from "../../../utils/dateUtils";
import {PhotoProvider, PhotoView} from "react-photo-view";

const {Option} = Select;
/*

 */

export default class EmergencyHome extends Component {
    state = {
        emergencys: [],
        newEmergencys:[],
        detail: "",
        loading: false,
        showMap: false
    };

    /**
     * 获取用户列表
     * @returns {Promise<void>}
     */
    getChecksEmergency = async () => {
        this.setState({loading: true});
        const request = await reqGetChecksByCheckType("应急信息");
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const emergencys = request.data;
            let newEmergencys = emergencys.filter(item => item.check_status === 0);
            this.setState({
                emergencys,
                newEmergencys,
                loading: false
            })
        }
    };

    componentDidMount() {
        this.getChecksEmergency()
    }

    handleChange = async (value) => {
        this.setState({loading:true});
        message.success(value);
        // const request = await reqGetHelpInformationByType(value);
        // console.log(request);
        // const {meta} = request;
        const {emergencys} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newEmergencys = emergencys.filter(item => item.type_id.emergency_type === value);
        this.setState({
            newEmergencys,
            loading: false
        })
    };



    //解决状态
    handleChange2 = async (value) => {
        this.setState({loading:true});
        // message.success(value);
        const {emergencys} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newEmergencys = emergencys.filter(item => item.check_status === parseInt(value));
        console.log(newEmergencys);
        this.setState({
            newEmergencys,
            loading: false
        })
    };



    render() {
        const { loading, newEmergencys} = this.state;
        const title = (
            <div>
                <span style={{fontWeight: "bold", fontSize: 16}}>应急信息类型:</span>
                <Select onChange={this.handleChange} placeholder="请选择应急信息类型" defaultValue="疫情防控"
                        style={{width: 150, marginLeft: 8}}>
                    <Option value="疫情防控">疫情防控</Option>
                    <Option value="自然灾害">自然灾害</Option>
                    <Option value="电信反炸">电信反炸</Option>
                    <Option value="交通出行">交通出行</Option>
                    <Option value="生活设施">生活设施</Option>
                    <Option value="消费投诉">消费投诉</Option>
                </Select>
                <span style={{fontWeight:"bold", fontSize:16, marginLeft: 5}}>审核状态:</span>
                <Select onChange={this.handleChange2} placeholder="请选择审核状态"  defaultValue="未审核" style={{width: 150, marginLeft:8}}>
                    <Option value="0">未审核</Option>
                    <Option value="1">已审核</Option>
                    <Option value="2">未通过</Option>
                </Select>
            </div>
        );
        return (
            <Card title={title}>
                <List
                    itemLayout="vertical"
                    size="large"
                    pagination={{
                        onChange: page => {
                            console.log(page);
                        },
                        pageSize: 3,
                    }}
                    style={{fontSize: 20}}
                    loading={loading}
                    dataSource={newEmergencys}
                    renderItem={item => {
                        const {type_id} = item;
                        const status = item.check_status;
                        let text;
                        let color;
                        if (status === 0) {
                            text = "未审核";
                            color = "green"
                        } else if (status === 1) {
                            text = "审核已通过";
                            color = "blue"
                        } else {
                            text = "审核未通过";
                            color = "red"
                        }
                        return (
                            <List.Item
                                key={item._id}
                                style={{fontSize: 18}}
                                extra={
                                    <PhotoProvider>
                                        <PhotoView
                                            src={type_id.emergency_picture}
                                        >
                                            <img
                                                src={type_id.emergency_picture}
                                                style={{ objectFit: 'cover' }}
                                                style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                                alt="picture" />
                                        </PhotoView>
                                    </PhotoProvider>
                                    // <img
                                    //     style={{width: 180, height: 180, border: "3px solid #F0F2F5"}}
                                    //     alt="logo"
                                    //     src={type_id.emergency_picture}
                                    // />
                                }
                            >
                                <List.Item.Meta

                                    title={<a onClick={() => this.props.history.push('/check/emergency/detail', {item})}
                                              style={{
                                                  fontSize: 20,
                                                  fontWeight: 'bold'
                                              }}>{type_id.emergency_title}</a>}
                                    description={
                                        <div>
                                        <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>类型：</span>
                                            <Tag color='cyan'>{type_id.emergency_type}</Tag>
                                        </span>
                                            <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>紧急度：</span>
                                            <Tag color='cyan'>{type_id.urgency}</Tag>
                                        </span>
                                            <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>审核状态：</span>
                                            <Tag color={color}>{text}</Tag>
                                        </span>
                                            <span style={{marginRight: 8}}>
                                            <span style={{marginRight: 5}}>发布时间：</span>
                                                {formateDate(type_id.emergency_time)}
                                        </span>
                                        </div>
                                    }
                                />
                                <br/>
                            </List.Item>
                        )
                    }}
                />
            </Card>
        )
    }

}