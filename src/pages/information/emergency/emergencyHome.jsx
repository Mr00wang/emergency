import React, {Component} from "react";
import {Button, Card, Icon, List, message, Modal, Select, Tag} from "antd";
import {
    reqAddEmergency,
    reqAddGoodsInformation,
    reqDeleteEmergency,
    reqGetEmergencyInformation,
    reqGetEmergencyInformationByType, reqUpdateEmergency, reqUpdateGoodsInformation, reqUpdateHelpState,
} from "../../../api";
import {formateDate} from "../../../utils/dateUtils";
import GoodsForm from "../goods/goods-form";
import EmergencyForm from "./emergency-form";
import {PhotoProvider, PhotoView} from "react-photo-view";

const {Option} = Select;
/*

 */

export default class EmergencyHome extends Component {
    state = {
        emergencys: [],
        newEmergency: [],
        detail: "",
        loading: false,
        isShow:false,
        modalVisible: false
    };

    /**
     * 获取列表
     * @returns {Promise<void>}
     */
    getEmergencyInformation = async () => {
        this.setState({loading: true});
        const request = await reqGetEmergencyInformation();
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const emergencys = request.data;
            let newEmergency = emergencys.filter(item => item.check_id.check_status === 1);
            this.setState({
                // emergencys,
                newEmergency,
                loading: false
            })
        }
    };

    /*
显示添加界面
 */
    showAdd = () => {
        this.emergency = null;// 去除前面保存的user
        this.setState({isShow: true})
    };

    /*
    显示修改界面
     */
    showUpdate = (emergency) => {
        this.emergency = emergency;// 保存user
        this.setState({
            isShow: true
        })
    };

    //类型
    handleChange = async (value) => {
        this.setState({loading:true});
        message.success(value);
        const request = await reqGetEmergencyInformationByType(value);
        console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const emergencys = request.data;
            let newEmergency = emergencys.filter(item => item.check_id.check_status === 1);
            this.setState({
                newEmergency,
                loading: false
            })
        }
    };


    componentDidMount() {
        this.getEmergencyInformation()
    }

    /**
     * 响应点击取消: 隐藏题库选择框
     */
    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            modalVisible: false
        })
    };

    /**
     * 删除应急信息状态
     * @param help
     */
    deleteEmergency = (emergency) => {
        console.log(emergency);
        Modal.confirm({
            title: `确认已解决 ${emergency.emergency_title} 的求助吗?`,
            onOk: async () => {
                const result = await reqDeleteEmergency(emergency._id,);
                const {meta} = result;
                if(meta.state === 200) {
                    message.success('该信息已删除!');
                    this.getEmergencyInformation();
                }
            }
        })
    };


    /*
   添加/更新资源
    */
    addOrUpdateEmergency = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                this.setState({isShow: false});

                // 1. 收集输入数据
                const {emergency_title, emergency_type, emergency_context} = this.form.getFieldsValue();
                this.form.resetFields();

                // 如果是更新, 需要给user指定_id属性
                let request;
                if (this.emergency) {
                    const _id = this.emergency._id;
                    request = await reqUpdateEmergency(_id, emergency_title, emergency_type, emergency_context);
                    const {meta} = request;
                    // 3. 更新列表显示
                    if(meta.state === 200) {
                        message.success("更新成功");
                        this.getEmergencyInformation();
                    }else {
                        message.error("更新失败");
                    }
                } else {
                    // 2. 提交添加的请求
                    console.log(emergency_title, emergency_type, emergency_context);
                    request = await reqAddEmergency(emergency_title, emergency_type, emergency_context);
                    const {meta} = request;
                    // 3. 更新列表显示
                    if(meta.state === 200) {
                        message.success("添加成功");
                        this.getEmergencyInformation();
                    }else {
                        message.error("添加失败");
                    }
                }
            }
        })
    };


    render() {
        const {newEmergency, loading, isShow} = this.state;
        const emergency = this.emergency || {};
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
            </div>
        );
        const extra = (
            <span>
              <Button type="primary" onClick={this.showAdd}>
                  <Icon type="plus"/>
                  <span>添加应急信息</span>
              </Button>
          </span>
        );
        return (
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
                    style={{fontSize: 20}}
                    loading={loading}
                    dataSource={newEmergency}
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
                                key={item.id}
                                style={{fontSize: 18}}
                                actions={[
                                    <Button type='link' onClick={() => this.showUpdate(item)}>
                                        <Icon type="edit" style={{marginRight: 5, fontSize: 16}}/>
                                        <span style={{fontSize: 16}}>修改</span>
                                    </Button>,
                                    <Button type='link' onClick={() => this.deleteEmergency(item)}>
                                        <Icon type="delete" style={{fontSize: 16}}/>
                                        <span style={{fontSize: 16}}>删除</span>
                                    </Button>
                                ]}
                                extra={
                                    <PhotoProvider>
                                        <PhotoView
                                            src={item.emergency_picture}
                                        >
                                            <img
                                                src={item.emergency_picture}
                                                style={{ objectFit: 'cover' }}
                                                style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                                alt="picture" />
                                        </PhotoView>
                                    </PhotoProvider>
                                    // <img
                                    //     style={{width: 180, height: 180, border: "3px solid #F0F2F5"}}
                                    //     alt="logo"
                                    //     src={item.emergency_picture}
                                    // />
                                }
                            >
                                <List.Item.Meta

                                    // title={<a onClick={() => this.props.history.push('/information/emergency/detail', {item})}
                                    title={<a href={item.emergency_context} target="_blank"
                                            style={{
                                                   fontSize: 20,
                                                   fontWeight: 'bold'
                                               }}>{item.emergency_title}</a>}
                                    description={
                                        <div>
                                        <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>类型：</span>
                                            <Tag color='cyan'>{item.emergency_type}</Tag>
                                        </span>
                                            <span style={{marginRight: 8}}>
                                            <span style={{marginRight: 5}}>发布时间：</span>
                                                {formateDate(item.emergency_time)}
                                        </span>
                                        </div>
                                    }

                                />
                                <br/>
                                <div>
                                    <Tag color='purple' style={{fontSize: 14}}>
                                        紧急度：{item.emergency_emergency}
                                    </Tag>
                                    <Tag color={color} style={{fontSize: 14}}>
                                        {text}
                                    </Tag>
                                </div>
                            </List.Item>
                        )
                    }}
                />
                <Modal
                    title={emergency._id ? '修改应急信息' : '添加应急信息'}
                    visible={isShow}
                    onOk={this.addOrUpdateEmergency}
                    onCancel={() => {
                        this.form.resetFields();
                        this.setState({isShow: false})
                    }}
                >
                    <EmergencyForm
                        setForm={form => this.form = form}
                        emergency={emergency}
                    />
                </Modal>
            </Card>
        )
    }

}