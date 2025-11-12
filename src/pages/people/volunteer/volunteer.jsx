import React, {Component} from 'react'
import {Card, Button, Table, Modal, message, Icon, Tag} from 'antd'
import {formateDate} from "../../../utils/dateUtils"
import LinkButton from "../../../component/link-button";
import {
    reqDeleteVolunteer, reqGetVolunteers, reqUpdateVolunteer, reqAddVolunteer
} from "../../../api";
import VolunteerForm from "./volunteer-form";

/*
用户路由
 */
export default class Volunteer extends Component {

    state = {
        volunteers: [], // 所有用户列表
        roles: [], // 所有角色列表
        isShow: false, // 是否显示确认框
        loading: false,
    };

    initColumns = () => {
        this.columns = [
            {
                title: '序号',
                render: (text, record, index) => `${index + 1}`
            },
            {
                title: '姓名',
                dataIndex: 'volunteer_name'
            },
            {
                title: '电话',
                dataIndex: 'volunteer_phone'
            },
            {
                title: '地址',
                dataIndex: 'volunteer_address'
            },
            {
                title: '注册时间',
                dataIndex: 'volunteer_time',
                render: (item) => {
                    return formateDate(item);
                }
            },
            {
                title: '审核状态',
                render: (item) => {
                    const {check_id} = item;
                    const status = check_id.check_status;
                    let text;
                    let color;
                    if (status === 0) {
                        text = "未审核";
                        color = "green"
                    } else if (status === 1) {
                        text = "已通过";
                        color = "blue"
                    } else {
                        text = "未通过";
                        color = "red"
                    }
                    return <Tag color={color}>{text}</Tag>
                }
            },
            {
                title: '操作',
                render: (volunteer) => (
                    <span>
                        <LinkButton onClick={() => this.showUpdate(volunteer)}>修改</LinkButton>
                        <LinkButton onClick={() => this.deleteVolunteer(volunteer)}>删除</LinkButton>
                    </span>
                )
            },
        ]
    };


    /*
    显示添加界面
     */
    showAdd = () => {
        this.user = null;// 去除前面保存的user
        this.setState({isShow: true})
    };

    /*
    显示修改界面
     */
    showUpdate = (volunteer) => {
        this.volunteer = volunteer;// 保存user
        this.setState({
            isShow: true
        })
    };

    /**
     * 删除指定志愿者
     * @param volunteer
     */
    deleteVolunteer = (volunteer) => {
        Modal.confirm({
            title: `确认删除 ${volunteer.volunteer_name} 吗?`,
            onOk: async () => {
                const result = await reqDeleteVolunteer(volunteer._id);
                const {meta} = result;
                if(meta.state === 200) {
                    message.success('删除志愿者信息成功!');
                    this.getVolunteers()
                }
            }
        })
    };
    /*
    添加/更新用户
     */
    addOrUpdateVolunteer = async () => {

        this.setState({isShow: false});

        // 1. 收集输入数据
        const {volunteer_name, volunteer_phone, volunteer_address} = this.form.getFieldsValue();
        this.form.resetFields();

        // 如果是更新, 需要给user指定_id属性
        let request;
        if (this.volunteer) {
            const _id = this.volunteer._id;
            request = await reqUpdateVolunteer(_id, volunteer_name, volunteer_phone, volunteer_address);
            const {meta} = request;
            // 3. 更新列表显示
            if(meta.state === 200) {
                message.success("更新志愿者成功");
                this.getVolunteers()
            }else {
                message.error("更新志愿者失败");
            }
        } else {
            // 2. 提交添加的请求
            console.log();
            request = await reqAddVolunteer(volunteer_name, volunteer_phone, volunteer_address);
            const {meta} = request;
            // 3. 更新列表显示
            if(meta.state === 200) {
                message.success("添加志愿者成功");
                this.getVolunteers()
            }else {
                message.error("添加志愿者失败");
            }
        }
    };

    /**
     * 获取用户列表
     * @returns {Promise<void>}
     */
    getVolunteers = async () => {
        this.setState({loading:true});
        const result = await reqGetVolunteers();
        console.log(result);
        const {meta} = result;
        if (meta.state === 200) {
            const volunteers = result.data;
            this.setState({
                volunteers,
                loading: false
            })
        }
    };

    componentDidMount () {
        this.getVolunteers()
    }

    componentWillMount () {
        this.initColumns()
    }

    render() {
        const {volunteers, isShow, loading} = this.state;
        const volunteer = this.volunteer || {};
        const title = (
            <Button type='primary' onClick={this.showAdd}>
                <Icon type='plus'/>
                <span>添加志愿者</span>
            </Button>
        );
        const extra = (
            <Button type="primary">
                <Icon type="download"/>
                <span>导出Excel</span>
            </Button>
        );
        return (
            <Card title={title} extra={extra}>
                <Table
                    bordered
                    rowKey='_id'
                    dataSource={volunteers}
                    loading={loading}
                    columns={this.columns}
                    pagination={{defaultPageSize: 5, showQuickJumper: true, pageSizeOptions : [5,10,15,20]}}
                />

                <Modal
                    title={volunteers._id ? '修改志愿者' : '添加志愿者'}
                    visible={isShow}
                    onOk={this.addOrUpdateVolunteer}
                    onCancel={() => {
                        this.form.resetFields();
                        this.setState({isShow: false})
                    }}
                >
                    <VolunteerForm
                        setForm={form => this.form = form}
                        volunteer={volunteer}
                    />
                </Modal>
            </Card>
        )
    }
}