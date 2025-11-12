import React,{Component} from "react";
import {formateDate, formateDate1} from "../../../utils/dateUtils";
import {Button, Card, Icon, message, Modal, Select, Table, Tag} from "antd";
import LinkButton from "../../../component/link-button";
import {reqGetChecksByCheckType, reqUpdateCheck} from "../../../api";
import memoryUtils from "../../../utils/memoryUtils";
import AddText from "../add-text";
import ShowGoodsDetail from "../../../component/show-goods-detail";
import ExportJsonExcel from 'js-export-excel'
const {Option} = Select;
/*

 */

export default class Goods extends Component{

    state = {
        goodsList:[],
        goods:{},
        newGoods:[],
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
    getCheckGoods = async () => {
        this.setState({loading:true});
        const result = await reqGetChecksByCheckType("资源信息");
        console.log(result);
        const {meta} = result;
        if (meta.state === 200) {
            const goodsList = result.data;
            let newGoods = goodsList.filter(item => item.check_status === 0)
            this.setState({
                goodsList,
                newGoods,
                loading: false
            })
        }
    };

    componentDidMount() {
        this.getCheckGoods();
    }

    componentWillMount() {
        this.initColumns();
    }

    onRow = (goods) => {
        return {
            onClick: event => { // 点击行
                console.log('row onClick()', goods);
                // alert('点击行')
                this.setState({
                    goods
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
                const goods = type_id;
                console.log(goods);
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
                    this.getCheckGoods();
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
                const goods = type_id;
                console.log(goods);
                Modal.confirm({
                    title: `确认拒绝 ${goods.goods_name} 吗?`,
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
                            this.getCheckGoods();
                        }
                    }
                })
            }
        })
    };

    //解决状态
    handleChange2 = async (value) => {
        this.setState({loading:true});
        // message.success(value);
        const {goodsList} = this.state;
        // const request = await reqGetHelpInformationByType(value);
        let newGoods = goodsList.filter(item => item.check_status === parseInt(value));
        console.log(newGoods);
        this.setState({
            newGoods,
            loading: false
        })
    };


    /**
     * 导出信息
     * @constructor
     */
    ExportToExcel = () => {
        const data = this.state.goodsList;
        // const {groupName} = this.state.group;
        var option = {};
        let dataTable = [];
        if (data) {
            for (let i in data) {
                if (data) {
                    let obj = {
                        '资源名称': data[i].type_id.goods_name,
                        '资源类别': data[i].type_id.goods_type,
                        '详情':data[i].type_id.goods_detail,
                        '数量':data[i].type_id.goods_num,
                        '来源':data[i].type_id.goods_origin,
                        '去向':data[i].type_id.goods_assign,
                        '负责人':data[i].type_id.goods_people,
                        '时间':formateDate1(data[i].type_id.goods_time)
                        // 'totalTime': moment(data[i].stockDate).format('DD/MM/YYYY')
                    };
                    dataTable.push(obj);
                }
            }
        }

        option.fileName = '资源信息';  //导出的Excel文件名
        option.datas = [
            {
                sheetData: dataTable,
                sheetName: 'sheet',
                sheetFilter: ['资源名称', '资源类别', '资源详情', '资源数量','资源来源','资源去向', '资源负责人', '资源登记时间'],
                sheetHeader: ['资源名称', '资源类别', '资源详情', '资源数量','资源来源','资源去向', '资源负责人', '资源登记时间'],
                columnWidths : [10,10,20,10,10,10,10,10],
            }
        ];

        let toExcel = new ExportJsonExcel(option);
        toExcel.saveExcel();
    };
    render() {
        const {goodsList,goods, loading, modalVisible, addVisible, isMethod, newGoods} = this.state;
        const record = this.record || {};
        const title = (
            <div>
                <span style={{fontWeight: "bold", fontSize: 16}}>应急资源类型:</span>
                <Select onChange={this.handleChange} placeholder="请选择应急资源类型" defaultValue="疫情防控"
                        style={{width: 150, marginLeft: 8}}>
                    <Option value="疫情防控">疫情防控</Option>
                    <Option value="抗洪救灾">抗洪救灾</Option>
                    <Option value="交通出行">交通出行</Option>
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
            <Button type="primary" onClick={this.ExportToExcel}>
                <Icon type="download"/>
                <span>导出Excel</span>
            </Button>
        );
        return(
            <Card title={title} extra={extra}>
                <Table
                    bordered
                    rowKey='_id'
                    dataSource={newGoods}
                    loading={loading}
                    columns={this.columns}
                    pagination={{defaultPageSize: 5, showQuickJumper: true, pageSizeOptions : [5,10,15,20]}}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: [goods._id],
                        onSelect: (goods) => { //
                            console.log(goods)// 选择某个radio时回调
                            this.setState({
                                goods
                            })
                        }
                    }}
                    onRow={this.onRow}
                />
                <Modal
                    title="查看志愿者信息"
                    visible={modalVisible}
                    onOk={this.handleCancel}
                    onCancel={this.handleCancel}
                    width="1200px"
                    maskClosable={false}
                    // style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <ShowGoodsDetail record={record}/>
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