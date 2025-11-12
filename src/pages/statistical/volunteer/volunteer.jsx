import React,{Component} from 'react'
import {Button, Card, Col, Icon, Statistic} from "antd"
import ReactEcharts from "echarts-for-react"
import {reqGetHelpInformation, reqGetVolunteers} from "../../../api";
/*
柱状图路由
 */
export default class Volunteer extends Component{
    state = {
       volunteerNum:"" // 库存的数组
    };

    /**
     * 获取
     * @returns {Promise<void>}
     */
    getVolunteer = async () => {
        this.setState({loading:true});
        const request = await reqGetVolunteers();
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            let volunteer = request.data;

            let volunteerNum = volunteer.length;

            this.setState({

                volunteerNum,
                loading:false
            })
        }
    };

    componentDidMount() {
        this.getVolunteer()
    }

    update = () => {
        this.setState(state => ({
            sales: state.sales.map(sale => sale + 1),
            stores: state.stores.reduce((pre, store) => {
                pre.push(store-1);
                return pre
            }, []),
        }))
    }

    /*
    返回柱状图的配置对象
     */
    getOption = (sales, stores) => {
        return {
            title: {
                text: 'ECharts 入门示例'
            },
            tooltip: {},
            legend: {
                data:['销量', '库存']
            },
            xAxis: {
                data: ["衬衫","羊毛衫","雪纺衫","裤子","高跟鞋","袜子"]
            },
            yAxis: {},
            series: [{
                name: '销量',
                type: 'line',
                data: sales
            }, {
                name: '库存',
                type: 'line',
                data: stores
            }]
        }
    }

    render() {
        const {volunteerNum} = this.state;
        return (
            <div>
                <Card>
                    <Button type='primary' onClick={this.update}>更新</Button>
                </Card>

                <Col span={16}>
                    <Card>
                        <Statistic
                            title="申请志愿者人数"
                            value={volunteerNum}
                            // precision={2}
                            valueStyle={{ color: 'green' }}
                            prefix={<Icon type="user" />}
                            suffix="人"
                        />
                    </Card>
                </Col>

            </div>
        )
    }
}