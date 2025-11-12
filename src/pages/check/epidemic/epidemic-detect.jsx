import React,{Component} from "react";
import {formateDate} from "../../../utils/dateUtils";
import {Button, Card, Icon, List, message, Modal, Tag, Input, Select} from "antd";
import {reqGetChecksByCheckType, reqUpdateCheck} from "../../../api";
import memoryUtils from "../../../utils/memoryUtils";
import AddText from "../add-text";
import {PhotoProvider, PhotoView} from "react-photo-view";
import EpidemicMapComponent from "../../../component/map/EpidemicMapComponent";

const { Search } = Input;
const {Option} = Select;
/*

 */
export default class EpidemicDetect extends Component{
    state = {
        epidemics:[],
        epidemic:{},
        epidemicName:"",
        loading:false,
        addVisible: false,
        isMethod: true,
        showMap:false
    };


    /**
     * 响应点击取消
     */
    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            modalVisible: false,
            addVisible: false
        })
    };

    /**
     * 获取核酸检测审核列表
     * @returns {Promise<void>}
     */
    getCheckEpidemic = async () => {
        this.setState({loading:true});
        const request = await reqGetChecksByCheckType("核酸检测");
        console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const epidemics = request.data;
            this.setState({
                epidemics,
                loading: false
            })
        }
    };

    componentDidMount() {
        this.getCheckEpidemic();
    }

    showPassAddTextModel = (record) => {
        this.record = record;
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

    /**
     * 通过审核
     * @returns {Promise<void>}
     */
    passEpidemic = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                const {check_text} = values;
                this.form.resetFields();
                const {_id} = this.record;
                console.log(_id);
                console.log(check_text);
                console.log(this.record);
                const check_people = memoryUtils.user.user_name;
                const check_time = Date.now();
                const check_status = 1;
                const result = await reqUpdateCheck(_id, check_people, check_status, check_text, check_time);
                const {meta} = result;
                if (meta.state === 200) {
                    message.success('审核已通过!');
                    this.setState({
                        addVisible:false
                    });
                    this.getCheckEpidemic();
                }
            }
        })
    };

    /**
     * 审核拒绝
     */
    rejectEpidemic = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                const {type_id} = this.record;
                const epidemic = type_id;
                console.log(epidemic);
                Modal.confirm({
                    title: `确认拒绝 ${epidemic.epidemic_name} 吗?`,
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
                            this.getCheckEpidemic();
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
        const {epidemics, loading, addVisible, isMethod, showMap} = this.state;
        const title = (
            <div>
                <span style={{fontWeight:"bold", fontSize:16}}>审核状态:</span>
                <Select onChange={this.handleChange2} placeholder="请选择审核状态"  defaultValue="未审核" style={{width: 150, marginLeft:8}}>
                    <Option value="0">未审核</Option>
                    <Option value="1">已审核</Option>
                    <Option value="2">未通过</Option>
                </Select>
                <Search
                    style={{width: 300,  marginLeft: 10}}
                    placeholder="输入核酸检测点名称搜索"
                    enterButton="Search"
                    onSearch={value => this.searchByName(value)}

                />
            </div>
        );
        const extra = (
            <Button type="primary">
                <Icon type="download"/>
                <span>导出Excel</span>
            </Button>
        );
        return(
            <Card title={title} extra={extra}>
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
                    dataSource={epidemics}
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
                                            src={type_id.epidemic_picture}
                                        >
                                            <img
                                                src={type_id.epidemic_picture}
                                                style={{ objectFit: 'cover' }}
                                                style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                                alt="picture" />
                                        </PhotoView>
                                    </PhotoProvider>
                                    // <img
                                    //     style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                    //     alt="logo"
                                    //     src={type_id.epidemic_picture}
                                    // />
                                }
                            >
                                <List.Item.Meta
                                    title={<div>
                                        <span style={{fontSize: 20,fontWeight:'bold', marginRight: 10}}>{`${type_id.epidemic_name}`}</span>
                                        <Tag color='purple' style={{fontSize: 14}}>
                                            目前预计等待人数：{type_id.epidemic_totalPeople}人
                                        </Tag>
                                    </div>}
                                    description={
                                        <div>
                                            <span style={{marginRight: 15}}>
                                                <span style={{fontWeight:'bold', marginRight:5}}>地点：</span>
                                                {type_id.epidemic_address}
                                            </span>
                                            <span>
                                                <span style={{fontWeight:'bold', marginRight:5}}>审核状态：</span>
                                                 <Tag color={color} style={{fontSize: 14}}>
                                                    {text}
                                                </Tag>
                                            </span>
                                        </div>
                                    }
                                />
                                <span style={{marginRight: 5, fontWeight: 'bold'}}>开始时间：</span>{formateDate(type_id.epidemic_startTime)}
                                <span style={{marginLeft: 15, fontWeight: 'bold'}}>结束时间：</span>{formateDate(type_id.epidemic_endTime)}
                                <br/><br/>
                                <span style={{marginRight: 5, fontWeight: 'bold'}}>注意事项：</span>{type_id.epidemic_illustrate}
                                <br/><br/>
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
                    title="填写备注"
                    visible={addVisible}
                    onOk={isMethod ? this.passEpidemic : this.rejectEpidemic}
                    onCancel={this.handleCancel}
                    width="600px"
                    maskClosable={false}
                    destroyOnClose={true}
                >
                    <AddText setForm={(form) => this.form = form} />
                </Modal>
                <Modal
                    title="查看核酸检测点位置信息"
                    visible={showMap}
                    onOk={this.handleCancel}
                    onCancel={this.handleCancel}
                    width="1200px"
                    maskClosable={true}
                    style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <EpidemicMapComponent record={this.map}/>
                </Modal>
            </Card>
        )
    }

}