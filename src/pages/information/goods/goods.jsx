import React,{Component} from "react";
import {Button, Card, Icon, message, Modal, Table, Tag} from "antd";
import {formateDate} from "../../../utils/dateUtils";
import LinkButton from "../../../component/link-button";
import {
    reqAddGoodsInformation,
    reqDeleteGoodsInformation,
    reqGetGoodsInformation,
   reqUpdateGoodsInformation
} from "../../../api";
import memoryUtils from "../../../utils/memoryUtils";
import GoodsForm from "./goods-form";
import ShowGoodsDetail from "../../../component/show-goods-detail";

/*

 */

export default class Goods extends Component{
    state = {
        goodsList:[],
        newGoods:[],
        loading: false,
        isShow:false,
        modalVisible: false
    };

    initColumns = () => {
        this.columns = [
            {
                title: '序号',
                render: (text, record, index) => `${index + 1}`
            },
            {
                title: '资源名称',
                dataIndex: 'goods_name',
                render: (text, record) => {
                    // console.log(record);
                    return(
                        <LinkButton onClick={() => {
                            this.showDetailModal(record)}}>{record.goods_name}</LinkButton>
                    )
                }
            },
            {
                title: '数量',
                dataIndex: 'goods_num'
            },
            {
                title: '资源类型',
                dataIndex: 'goods_type'
            },
            {
                title: '来源',
                dataIndex: 'goods_origin'
            },
            {
                title: '分配去向',
                dataIndex: 'goods_assign'
            },
            {
                title: '负责人',
                dataIndex: 'goods_people'
            },
            {
                title: '创建时间',
                dataIndex: 'goods_time',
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
                render: (goods) => (
                    <span>
                        <LinkButton onClick={() => this.showUpdate(goods)}>修改</LinkButton>
                        <LinkButton onClick={() => this.deleteGoods(goods)}>删除</LinkButton>
                    </span>
                )
            }
        ]
    };

    showDetailModal = (record) => {
        this.record = record;
        console.log(record);
        this.setState({
            modalVisible:true
        })
    };


    /*
  显示添加界面
   */
    showAdd = () => {
        this.goods = null;// 去除前面保存的user
        this.setState({isShow: true})
    };

    /*
    显示修改界面
     */
    showUpdate = (goods) => {
        this.goods = goods;// 保存user
        this.setState({
            isShow: true
        })
    };


    /**
     * 获取用户列表
     * @returns {Promise<void>}
     */
    getGoods = async () => {
        this.setState({loading:true});
        const result = await reqGetGoodsInformation();
        console.log(result);
        const {meta} = result;
        if (meta.state === 200) {
            const goodsList = result.data;
            let newGoods = goodsList.filter(item => item.check_id.check_status === 1);
            this.setState({
                newGoods,
                loading: false
            })
        }
    };

    componentDidMount () {
        this.getGoods()
    }

    componentWillMount () {
        this.initColumns()
    }

    /*
   添加/更新资源
    */
    addOrUpdateGoods = async () => {
        this.form.validateFields(async (error, values) => {
            if (!error) {
                this.setState({isShow: false});

                // 1. 收集输入数据
                const {goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people} = this.form.getFieldsValue();
                this.form.resetFields();

                // 如果是更新, 需要给user指定_id属性
                let request;
                if (this.goods) {
                    const _id = this.goods._id;
                    request = await reqUpdateGoodsInformation(_id, goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people);
                    const {meta} = request;
                    // 3. 更新列表显示
                    if(meta.state === 200) {
                        message.success("更新资源信息成功");
                        this.getGoods()
                    }else {
                        message.error("更新资源信息失败");
                    }
                } else {
                    // 2. 提交添加的请求
                    // console.log();
                    request = await reqAddGoodsInformation(goods_name, goods_num, goods_type, goods_detail, goods_origin, goods_assign, goods_people);
                    const {meta} = request;
                    // 3. 更新列表显示
                    if(meta.state === 200) {
                        message.success("添加资源信息成功");
                        this.getGoods()
                    }else {
                        message.error("添加资源信息失败");
                    }
                }
            }
        })
    };

    /**
     * 删除资源信息
     * @param goods
     */
    deleteGoods = (goods) => {
        Modal.confirm({
            title: `确认删除 ${goods.goods_name} 吗?`,
            onOk: async () => {
                const result = await reqDeleteGoodsInformation(goods._id);
                const {meta} = result;
                if(meta.state === 200) {
                    message.success('删除资源信息成功!');
                    this.getGoods();
                }
            }
        })
    };

    /**
     * 响应点击取消: 隐藏题库选择框
     */
    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            modalVisible: false
        })
    };

    render() {
        const {newGoods,goodsList, loading, isShow, modalVisible} = this.state;
        const goods = this.goods || {};
        const title = (
            <Button type='primary' onClick={this.showAdd}>
                <Icon type='plus'/>
                <span>添加应急资源</span>
            </Button>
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
                    dataSource={newGoods}
                    loading={loading}
                    columns={this.columns}
                    pagination={{defaultPageSize: 5, showQuickJumper: true, pageSizeOptions : [5,10,15,20]}}
                />
                <Modal
                    title={goods._id ? '修改资源信息' : '添加资源信息'}
                    visible={isShow}
                    onOk={this.addOrUpdateGoods}
                    onCancel={() => {
                        this.form.resetFields();
                        this.setState({isShow: false})
                    }}
                >
                    <GoodsForm
                        setForm={form => this.form = form}
                        goods={goods}
                    />
                </Modal>
                <Modal
                    title="查看资源信息"
                    visible={modalVisible}
                    onOk={this.handleCancel}
                    onCancel={this.handleCancel}
                    width="1000px"
                    maskClosable={false}
                    // style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <ShowGoodsDetail record={this.record}/>
                </Modal>
            </Card>
        )
    }

}