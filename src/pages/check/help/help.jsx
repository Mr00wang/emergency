import React,{Component} from "react";
import {formateDate} from "../../../utils/dateUtils";
import {Avatar, Button, Card, Icon, List, message, Modal, Select, Table, Tag} from "antd";
import {reqGetChecksByCheckType, reqGetHelpInformationByType, reqUpdateCheck, reqUpdateHelpUrgency} from "../../../api";
import ShowMessage from "../../../component/showMessage";
import memoryUtils from "../../../utils/memoryUtils";
import AddTextNew from "../add-text-new";
import {PhotoProvider, PhotoView} from "react-photo-view";
import MyMapComponent from "../../../component/map/MyMapComponent";

const {Option} = Select;
/*

 */




export default class Help extends Component{

    state = {
        helps:[],
        newhelps: [],
        help:{},
        loading: false,
        modalVisible: false,
        addVisible: false,
        isMethod: true,
        showMap:false
    };


    compare = (prop) => {
        return function (obj1, obj2) {
            const val1 = obj1[prop];
            const val2 = obj2[prop];
            if (val1 < val2) {
                return -1;
            } else if (val1 > val2) {
                return 1;
            } else {
                return 0;
            }
        }
    };

    showModal = (record) => {
        this.record = record;
        console.log(record);
        this.setState({
            modalVisible:true
        })
    };

    /**
     * 响应点击取消
     */
    handleCancel2 = () => {
        // 隐藏确认框
        this.setState({
            modalVisible: false,
            addVisible: false
        })
    };

    /**
     * 获取列表
     * @returns {Promise<void>}
     */
    getCheckHelps = async () => {
        this.setState({loading:true});
        const result = await reqGetChecksByCheckType("求助信息");
        console.log(result);
        const {meta} = result;
        if (meta.state === 200) {
            const helps = result.data;
            helps.sort(this.compare("createTime"))
            let newhelps = helps.filter(item => item.check_status === 0)
            this.setState({
                helps,
                newhelps: newhelps,
                loading: false
            })
        }
    };

    componentDidMount() {
        this.getCheckHelps();
    }


    showPassAddTextModel = (record) => {
        this.record = record;
        // console.log(record)
        console.log(record);
        this.setState({
            addVisible:true,
            isMethod: true
        })
    };

    showRejectAddTextModel = (record) => {
        this.record = record;
        console.log(record);
        this.setState({
            addVisible:true,
            isMethod: false
        })
    };

    //求助类型
    handleChange = async (value) => {
        this.setState({loading:true});
        message.success(value);
        // const request = await reqGetHelpInformationByType(value);
        // console.log(request);
        // const {meta} = request;
        const {helps} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newhelps = helps.filter(item => item.type_id.help_type === value);
        this.setState({
            newhelps,
            loading: false
        })
    };

    //解决状态
    handleChange2 = async (value) => {
        this.setState({loading:true});
        // message.success(value);
        const {helps} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newhelps = helps.filter(item => item.check_status === parseInt(value));
        console.log(newhelps);
        this.setState({
            newhelps,
            loading: false
        })
    };

    /**
     * 通过审核
     * @returns {Promise<void>}
     */
    passVolunteer = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                const {type_id} = this.record;
                const help = type_id;
                console.log(help);
                const {check_text , urgency} = values;
                this.form.resetFields();
                const {_id} = this.record;
                const check_people = memoryUtils.user.user_name;
                const check_time = Date.now();
                const check_status = 1;
                const result = await reqUpdateCheck(_id, check_people, check_status, check_text, check_time);
                const {meta} = result;
                if (meta.state === 200) {
                    message.success('审核已通过!');
                    await reqUpdateHelpUrgency(help._id, urgency);
                    this.setState({
                        addVisible:false
                    });
                    this.getCheckHelps();
                }
            }
        })
    };

    /**
     * 审核拒绝
     */
    rejectVolunteer = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                const {type_id} = this.record;
                const help = type_id;
                console.log(help);
                Modal.confirm({
                    title: `确认拒绝 ${help.help_name} 吗?`,
                    onOk: async () => {
                        const {_id} = this.record;
                        const {check_text} = values;
                        this.form.resetFields();
                        const check_people = memoryUtils.user.user_name;
                        const check_time = Date.now();
                        const check_status = 2;
                        const result = await reqUpdateCheck(_id, check_people, check_status, check_text, check_time);
                        const {meta} = result;
                        if(meta.state === 200) {
                            message.success('审核已拒绝!');
                            this.setState({
                                addVisible:false
                            });
                            this.getCheckHelps();
                        }
                    }
                })
            }
        })
    };

    showMapModel = (item) => {
        this.map = item.type_id;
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


    render() {
        const {helps, loading, modalVisible, addVisible, isMethod, newhelps, showMap} = this.state;
        const record = this.record || {};
        const title = (
            <div>
                <span style={{fontWeight: "bold", fontSize: 16}}>求助信息类型:</span>
                <Select onChange={this.handleChange} placeholder="请选择求助信息类型" defaultValue="疫情防控"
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
        const extra = (
            <Button type="primary">
                <Icon type="download"/>
                <span>导出Excel</span>
            </Button>
        );
        return(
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
                    loading={loading}
                    style={{fontSize: 18}}
                    dataSource={newhelps}
                    renderItem={item => {
                        const {type_id} = item;
                        const status = item.check_status;
                        let text;
                        let color;
                        console.log(status);
                        if (status === 0) {
                            text = "未审核";
                            color = "green"
                        } else if (status === 1) {
                            text = "已审核通过";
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
                                    <Button type='link'
                                            onClick={() => this.showPassAddTextModel(item)}
                                            disabled={status !== 0}
                                    >
                                        <Icon type="check" style={{marginRight:5,fontSize:16}}/>
                                        <span style={{fontSize: 16}}>通过</span>
                                    </Button>,
                                    <Button type='link'
                                            onClick={() => this.showRejectAddTextModel(item)}
                                            disabled={status !== 0}
                                    >
                                        <Icon type="close" style={{fontSize:16}}/>
                                        <span style={{fontSize: 16}}>拒绝</span>
                                    </Button>
                                ]}
                                extra={
                                    <PhotoProvider>
                                        <PhotoView
                                            src={type_id.help_picture}
                                        >
                                            <img
                                                src={type_id.help_picture}
                                                style={{ objectFit: 'cover' }}
                                                style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                                alt="picture" />
                                        </PhotoView>
                                    </PhotoProvider>
                                    // <img
                                    //     style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                    //     alt="logo"
                                    //     src={type_id.help_picture}
                                    // />
                                }
                            >

                                <List.Item.Meta
                                    avatar={<Avatar src="https://wozhenhaokan.xyz:666/upload/image-1652073889021.jpg"/>}
                                    title={<div>
                                        <span style={{fontSize: 20}}>{`${type_id.help_name}(${type_id.help_phone})`}</span>
                                    </div>}
                                    description={
                                        <div>
                                            <Tag color='cyan'  style={{fontSize: 14}}>
                                                {type_id.help_type}
                                            </Tag>
                                            <Tag color='purple' style={{fontSize: 14}}>
                                                紧急度：{type_id.urgency}
                                            </Tag>
                                            <Tag color={color} style={{fontSize: 14}}>
                                                {text}
                                            </Tag>
                                            <Tag color={type_id.help_state === "已解决" ? "blue" : "red"} style={{fontSize: 14}}>
                                                {type_id.help_state}
                                            </Tag>
                                        </div>
                                    }
                                />
                                {type_id.help_context}<br/><br/>
                                <span style={{marginRight: 5, fontWeight: 'bold'}}>地址：</span>{type_id.help_address}
                                <span style={{marginLeft: 15, fontWeight: 'bold'}}>求助时间：</span>{formateDate(type_id.help_time)}<br/><br/>
                                {
                                    status !== 0 ?
                                        (
                                            <span>
                                                <span style={{marginRight: 5, fontWeight: 'bold'}}>审核人：</span>
                                                {item.check_people}
                                                <span style={{marginLeft: 15, fontWeight: 'bold'}}>审核时间：</span>
                                                    {formateDate(item.check_time)}
                                                <span style={{marginLeft: 15, fontWeight: 'bold'}}>审核备注：</span>
                                                {item.check_text}
                                            </span>

                                        ) : null
                                }
                            </List.Item>
                        )}}
                />
                <Modal
                    title="查看求助者信息"
                    visible={modalVisible}
                    onOk={this.showModal}
                    onCancel={this.handleCancel2}
                    width="600px"
                    maskClosable={false}
                    // style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <ShowMessage record={record}/>
                </Modal>
                <Modal
                    title="填写备注"
                    visible={addVisible}
                    onOk={isMethod ? this.passVolunteer : this.rejectVolunteer}
                    onCancel={this.handleCancel2}
                    width="600px"
                    maskClosable={false}
                    // style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <AddTextNew setForm={(form) => this.form = form} />
                </Modal>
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
                    <MyMapComponent record={this.map}/>
                </Modal>
            </Card>
        )
    }

}