import React,{Component} from "react";
import {formateDate} from "../../../utils/dateUtils";
import {Button, Card, Icon, Input, message, Modal, Select, Table, Tag} from "antd";
import LinkButton from "../../../component/link-button";
import {reqGetChecksByCheckType, reqGetEpidemicDetectByName, reqUpdateCheck} from "../../../api";
import ShowMessage from "../../../component/showMessage";
import memoryUtils from "../../../utils/memoryUtils";
import AddText from "../add-text";

const {Search} = Input;
const {Option} = Select
/*

 */

export default class Volunteer extends Component{

    state = {
        volunteers:[],
        newVolunteers:[],
        volunteer:{},
        loading: false,
        modalVisible: false,
        addVisible: false,
        isMethod: true
    };

    initColumns = () => {
        this.columns = [
            {
                title: '序号',
                render: (text, record, index) => {
                    // console.log(record);
                    const {type_id} = record;
                    return(
                        <LinkButton onClick={() => {
                            this.showModal(type_id)}}>{index + 1}</LinkButton>
                    )
                }
            },
            {
                title: '审核类型',
                dataIndex: 'check_type'
            },
            {
                title: '审核人',
                dataIndex: 'check_people'
            },
            {
                title: '审核状态',
                render: (item) => {
                    const status = item.check_status;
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
                title: '审核时间',
                dataIndex: 'check_time',
                render: (item) => {
                    return formateDate(item);
                }
            },
            {
                title: '备注',
                dataIndex: 'check_text'
            },
            {
                title: '创建时间',
                dataIndex: 'createTime',
                render: (item) => {
                    return formateDate(item);
                }
            },
            {
                title: '操作',
                width: 180,
                render: (check) => (
                    <span>
                        <Button type='primary'
                                onClick={() => {this.showPassAddTextModel(check)}}
                                disabled={check.check_status !== 0}
                                style={{marginRight: 8}}>通过</Button>
                        <Button type='danger'
                                onClick={() => {this.showRejectAddTextModel(check)}}
                                disabled={check.check_status !== 0}>拒绝</Button>
                    </span>
                )
            },
        ]
    };

    showModal = (record) => {
        this.record = record;
        console.log(record);
        this.setState({
            modalVisible:true
        })
    };

    /**
     * 响应点击取消: 隐藏题库选择框
     */
    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            modalVisible: false,
            addVisible: false
        })
    };

    /**
     * 获取志愿者审核列表
     * @returns {Promise<void>}
     */
    getCheckVolunteers = async () => {
        this.setState({loading:true});
        const result = await reqGetChecksByCheckType("志愿者信息");
        console.log(result);
        const {meta} = result;
        if (meta.state === 200) {
            const volunteers = result.data;
            let newVolunteers = volunteers.filter(item => item.check_status === 0);
            this.setState({
                volunteers,
                newVolunteers,
                loading: false
            })
        }
    };

    componentDidMount() {
        this.getCheckVolunteers();
    }

    componentWillMount() {
        this.initColumns();
    }

    onRow = (volunteer) => {
        return {
            onClick: event => { // 点击行
                console.log('row onClick()', volunteer);
                // alert('点击行')
                this.setState({
                    volunteer
                })
            },
        }
    };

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
    passVolunteer = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                const {type_id} = this.record;
                const volunteer = type_id;
                console.log(volunteer);
                const {check_text} = values;
                this.form.resetFields();
                const {_id} = this.record;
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
                    this.getCheckVolunteers();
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
                const volunteer = type_id;
                console.log(volunteer);
                Modal.confirm({
                    title: `确认拒绝 ${volunteer.volunteer_name} 吗?`,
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
                            this.getCheckVolunteers();
                        }
                    }
                })
            }
        })
    };

    searchByName = async (value) => {
       /* this.setState({loading:true});
        const request = await reqGetEpidemicDetectByName(value);
        const {meta} = request;
        if (meta.code === 200) {
            const epidemics = request.data;
            this.setState({
                epidemics,
                loading : false
            })
        }else {
            message.error(meta.msg);
        }*/
    };

    handleChange2 = async (value) => {
        this.setState({loading:true});
        // message.success(value);
        const {volunteers} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newVolunteers = volunteers.filter(item => item.check_status === parseInt(value));
        console.log(newVolunteers);
        this.setState({
            newVolunteers,
            loading: false
        })
    };

    render() {
        const {volunteers, newVolunteers, volunteer, loading, modalVisible, addVisible, isMethod} = this.state;
        const record = this.record || {};
        const title = (
            <div>
                <span style={{fontWeight:"bold", fontSize:16}}>审核状态:</span>
                <Select onChange={this.handleChange2} placeholder="请选择审核状态"  defaultValue="未审核" style={{width: 150, marginLeft:8}}>
                    <Option value="0">未审核</Option>
                    <Option value="1">已审核</Option>
                    <Option value="2">未通过</Option>
                </Select>
                <Search
                    style={{width: 300, marginLeft: 10}}
                    placeholder="输入备注搜索"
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
                <Table
                    bordered
                    rowKey='_id'
                    dataSource={newVolunteers}
                    loading={loading}
                    columns={this.columns}
                    pagination={{defaultPageSize: 5, showQuickJumper: true, pageSizeOptions : [5,10,15,20]}}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: [volunteer._id],
                        onSelect: (volunteer) => { //
                            console.log(volunteer)// 选择某个radio时回调
                            this.setState({
                                volunteer
                            })
                        }
                    }}
                    onRow={this.onRow}
                />
                <Modal
                    title="查看志愿者信息"
                    visible={modalVisible}
                    onOk={this.showModal}
                    onCancel={this.handleCancel}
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
                    onCancel={this.handleCancel}
                    width="600px"
                    maskClosable={false}
                    // style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <AddText setForm={(form) => this.form = form} />
                </Modal>
            </Card>
        )
    }

}