import React, {Component} from 'react'
import {
    Card,
    Button,
    Modal,
    message, Icon, List, Avatar, Tag, Select
} from 'antd'
import {
    reqDeleteGoodsInformation,
    reqGetHelpInformation,
    reqGetHelpInformationByType,
    reqUpdateHelpState
} from "../../../api";
import {formateDate} from "../../../utils/dateUtils";
import { PhotoProvider, PhotoView } from 'react-photo-view';
// import 'react-photo-view/dist/index.css';
import MapComponent from "../../../component/mapComponent/MapComponent";
import { Map } from 'react-amap';
import MyMapComponent from "../../../component/map/MyMapComponent";

const {Option} = Select;
/*
用户路由
 */
export default class Help extends Component {

    state = {
        helps:[],
        newhelps:[],
        isShow: false, // 是否显示确认框
        loading: false,
        type:"",
        showMap: false,
    };


    /**
     * 获取列表
     * @returns {Promise<void>}
     */
    getHelpInformation = async () => {
        this.setState({loading:true});
        const request = await reqGetHelpInformation();
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const helps = request.data;
            let newhelps = helps.filter(item => item.check_id.check_status === 1);
            this.setState({
                helps,
                newhelps,
                loading: false
            })
        }
    };

    //求助类型
    handleChange = async (value) => {
        this.setState({loading:true});
        message.success(value);
        const request = await reqGetHelpInformationByType(value);
        console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const helpData = request.data;
            this.setState({
                helps:helpData,
                newhelps: helpData,
                loading: false
            })
        }
    };

    //解决状态
    handleChange2 = async (value) => {
        this.setState({loading:true});
        // message.success(value);
        const {helps} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newhelps = helps.filter(item => item.help_state === value);
        this.setState({
            newhelps,
            loading: false
        })
    };

    showMapModel = (item) => {
        this.record = item;
        this.setState({
            showMap:true
        })
    };

    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            showMap: false
        })
    };

    componentDidMount () {
        this.getHelpInformation()
    }

    /**
     * 修改求助信息状态
     * @param help
     */
    updateHelpState = (help) => {
        console.log(help);
        Modal.confirm({
            title: `确认已解决 ${help.help_name} 的求助吗?`,
            onOk: async () => {
                const help_state = '已解决';
                const result = await reqUpdateHelpState(help._id, help_state);
                const {meta} = result;
                if(meta.state === 200) {
                    message.success('该求助已解决!');
                    this.getHelpInformation();
                }
            }
        })
    };

    render() {
        const {newhelps, loading, showMap} = this.state;
        const record = this.record || {};
        const title = (
            <div>
                <span style={{fontWeight:"bold", fontSize:16}}>求助类型:</span>
                <Select onChange={this.handleChange} placeholder="请选择求助类型" defaultValue="疫情防控" style={{width: 150, marginLeft:8}}>
                    <Option value="疫情防控">疫情防控</Option>
                    <Option value="电信反炸">电信反炸</Option>
                    <Option value="交通出行">交通出行</Option>
                    <Option value="生活设施">生活设施</Option>
                    <Option value="消费投诉">消费投诉</Option>
                </Select>
                <span style={{fontWeight:"bold", fontSize:16, marginLeft: 5}}>解决状态:</span>
                <Select onChange={this.handleChange2} placeholder="请选择解决状态"  style={{width: 150, marginLeft:8}}>
                    <Option value="未解决">未解决</Option>
                    <Option value="已解决">已解决</Option>
                </Select>
            </div>
        );
        const extra = (
            <div>
                <Button type='primary' onClick={this.showAdd} style={{marginRight: 6}}>
                    <Icon type='plus'/>
                    <span>添加</span>
                </Button>
                <Button type="primary">
                    <Icon type="download"/>
                    <span>导出Excel</span>
                </Button>
            </div>
        );
        return (
            <Card title={title} >
                <List
                    itemLayout="vertical"
                    size="large"
                    pagination={{
                        onChange: page => {
                            console.log(page);
                        },
                        pageSize: 3,
                    }}
                    loading={loading}
                    style={{fontSize: 18}}
                    dataSource={newhelps}
                    renderItem={item => {
                        const {check_id} = item;
                        const status = check_id.check_status;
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
                            style={{fontSize: 16}}
                            actions={[
                                <Button type='link' onClick={() => this.showMapModel(item)}>
                                    <Icon type="compass" style={{marginRight:5,fontSize:16}}/>
                                    <span style={{fontSize: 16}}>地图</span>
                                </Button>,
                                <Button type='link' onClick={() => this.updateHelpState(item)}>
                                    <Icon type="edit" style={{marginRight:5,fontSize:16}}/>
                                    <span style={{fontSize: 16}}>解决</span>
                                </Button>,
                                <Button type='link'>
                                    <Icon type="delete" style={{fontSize:16}}/>
                                    <span style={{fontSize: 16}}>删除</span>
                                </Button>
                            ]}
                            extra={
                                    <PhotoProvider>
                                        <PhotoView
                                            src={item.help_picture}
                                        >
                                            <img
                                                src={item.help_picture}
                                                 style={{ objectFit: 'cover' }}
                                                style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                                alt="picture" />
                                        </PhotoView>
                                    </PhotoProvider>
                                // <img
                                //     style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                //     alt="logo"
                                //     src={{item.help_picture}}
                                // />
                            }
                        >

                            <List.Item.Meta
                                avatar={<Avatar src="https://wozhenhaokan.xyz:666/upload/image-1652073889021.jpg"/>}
                                title={<div>
                                        <span style={{fontSize: 20}}>{`${item.help_name}(${item.help_phone})`}</span>
                                    </div>}
                                description={
                                       <div>
                                           <Tag color='cyan'  style={{fontSize: 14}}>
                                               {item.help_type}
                                           </Tag>
                                           <Tag color='purple' style={{fontSize: 14}}>
                                               紧急度：{item.help_emergency}
                                           </Tag>
                                           <Tag color={color} style={{fontSize: 14}}>
                                               {text}
                                           </Tag>
                                           <Tag color={item.help_state === "已解决" ? "blue" : "red"} style={{fontSize: 14}}>
                                               {item.help_state}
                                           </Tag>
                                       </div>
                                }
                            />
                            {item.help_context}<br/><br/>
                            <span style={{marginRight: 5, fontWeight: 'bold'}}>地址：</span>{item.help_address}
                            <span style={{marginLeft: 15, fontWeight: 'bold'}}>求助时间：</span>{formateDate(item.help_time)}
                        </List.Item>
                    )}}
                />
                <Modal
                    title="查看求助者位置信息"
                    visible={showMap}
                    onOk={this.handleCancel}
                    onCancel={this.handleCancel}
                    width="1200px"
                    maskClosable={true}
                    style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <MyMapComponent record={record}/>
                </Modal>
            </Card>
        )
    }
}