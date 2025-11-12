import React, {Component} from "react";
import {Button, Card, Icon, List, message, Modal, Tag} from "antd";
import LinkButton from "../../../component/link-button";
import {formateDate} from "../../../utils/dateUtils";
import memoryUtils from "../../../utils/memoryUtils";
import {reqUpdateCheck, reqUpdateEmergencyUrgency} from "../../../api";
import AddTextNew from "../add-text-new";

/*

 */

export default class EmergencyDetail extends Component {

    state = {
        emergency: [this.props.location.state.item],
        loading: false,
        addVisible: false,
        isMethod: true
    };

    showPassAddTextModel = (item) => {
        this.record = item;
        console.log(item);
        this.setState({
            addVisible:true,
            isMethod: true
        })
    };

    showRejectAddTextModel = (item) => {
        this.record = item;
        console.log(item);
        this.setState({
            addVisible:true,
            isMethod: false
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
                console.log(this.record);
                const {check_text, urgency} = values;
                this.form.resetFields();
                const {_id} = this.record;
                const check_people = memoryUtils.user.user_name;
                const check_time = Date.now();
                const check_status = 1;
                const result = await reqUpdateCheck(_id, check_people, check_status, check_text, check_time);
                const {meta} = result;
                if (meta.state === 200) {
                    message.success('审核已通过!');
                    await reqUpdateEmergencyUrgency(type_id._id, urgency);
                    this.setState({
                        addVisible:false
                    });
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
                const emergency = type_id;
                console.log(emergency);
                Modal.confirm({
                    title: `确认拒绝 ${emergency.emergency_title} 吗?`,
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
                        }
                    }
                })
            }
        })
    };

    /**
     * 响应点击取消: 隐藏题库选择框
     */
    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            addVisible: false
        })
    };

    render() {
        const {emergency, loading, addVisible, isMethod} = this.state;
        console.log(emergency);
        const data = emergency[0];
        const {type_id} = data;
        const title = (
            <span>
                <span>应急信息</span>
                <LinkButton onClick={() => this.props.history.goBack()}>
                     <Icon type="arrow-left" style={{marginRight: 5}}/>
                </LinkButton>
                <span>{type_id.emergency_title}</span>
            </span>
        );
        return (
            <Card title={title}>
                <List
                    itemLayout="vertical"
                    size="large"
                    style={{fontSize: 20}}
                    loading={loading}
                    dataSource={emergency}
                    renderItem={item => {
                        // console.log(item)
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
                                actions={[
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
                                    <img
                                        style={{width: 180, height: 180, border: "3px solid #F0F2F5"}}
                                        alt="logo"
                                        src={type_id.emergency_picture}
                                    />
                                }
                            >
                                <List.Item.Meta
                                    title={
                                        <span style={{fontSize: 20, fontWeight: 'bold'}}>
                                            {type_id.emergency_title}
                                            </span>
                                    }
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
                                {<a href={type_id.emergency_context} target='_blank'>{type_id.emergency_context}</a>}
                                <br/>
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

                                <br/>
                            </List.Item>
                        )
                    }}
                />
                <Modal
                    title="填写备注"
                    visible={addVisible}
                    onOk={isMethod ? this.passVolunteer : this.rejectVolunteer}
                    onCancel={this.handleCancel}
                    width="600px"
                    maskClosable={false}
                    // style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <AddTextNew setForm={(form) => this.form = form} />
                </Modal>
            </Card>
        )
    }

}