import React,{Component} from "react";
import {Card, Row, Col, Icon, message, Statistic} from 'antd';
import ReactEcharts from "echarts-for-react"
import './index.less'
import {
    reqGetEmergencyInformation,
    reqGetEpidemicDetect,
    reqGetGoodsInformation,
    reqGetHelpInformation
} from "../../api";
/*

 */

export default class Home extends Component{
    state = {
        helps:[],
        emergencys:[],
        goods:[],
        epidemics:[],
        helpOkNum:"",
        sales: [5, 20, 36, 10, 10, 20], // 销量的数组
        stores: [6, 10, 25, 20, 15, 10], // 库存的数组
    };

    /**
     * 获取
     * @returns {Promise<void>}
     */
    getHelpInformation = async () => {
        const request = await reqGetHelpInformation();
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            let helps = request.data;
            console.log(helps);
            let stateOK = helps.filter((item) =>
                item.help_state === "已解决"
            );
            console.log(stateOK)
            let helpOkNum = stateOK.length;

            this.setState({
                helps,
                helpOkNum
            })
        }
    };

    /**
     * 获取
     * @returns {Promise<void>}
     */
    getEmergencyInformation = async () => {
        const request = await reqGetEmergencyInformation();
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            const emergencys = request.data;
            this.setState({
                emergencys
            })
        }
    };

    getEpidemicDetect = async () => {
        const request = await reqGetEpidemicDetect();
        const {meta} = request;
        if (meta.state === 200) {
            const epidemics = request.data;
            this.setState({
                epidemics
            })
        } else {
            message.error(meta.msg);
        }
    };

    /**
     * 获取
     * @returns {Promise<void>}
     */
    getGoods = async () => {
        // this.setState({loading:true});
        const result = await reqGetGoodsInformation();
        console.log(result);
        const {meta} = result;
        if (meta.state === 200) {
            const goods = result.data;
            this.setState({
                goods
            })
        }
    };

    componentDidMount() {
        this.getEmergencyInformation();
        this.getEpidemicDetect();
        this.getGoods();
        this.getHelpInformation();
    }

    /*
       返回柱状图的配置对象
        */
    getOption = (sales, stores) => {
        return {
            title: {
                text: '历史记录图'
            },
            tooltip: {},
            legend: {
                data:['物品', '数量']
            },
            xAxis: {
                data: ["11-01","11-02","11-03","11-04","11-05","11-06"]
            },
            yAxis: {},
            series: [{
                name: '销量',
                type: 'bar',
                data: sales
            }, {
                name: '库存',
                type: 'bar',
                data: stores
            }]
        }
    };
    /*
      返回柱状图的配置对象
       */
    getOption1 = (sales, stores) => {
        return {
            title: {
                text: '历史记录图'
            },
            tooltip: {},
            legend: {
                data:['物品', '数量']
            },
            xAxis: {
                data: ["11-01","11-02","11-03","11-04","11-05","11-06"]
            },
            yAxis: {},
            series: [{
                name: '销量',
                type: 'pie',
                data: sales
            }, {
                name: '库存',
                type: 'pie',
                data: stores
            }]
        }
    };

    render() {
        const {sales, stores, emergencys, epidemics, goods, helps, helpOkNum} = this.state;
        let helpTotalNum = helps.length;
        // console.log(helps)


        let emergencyNum = emergencys.length;
        let epidemicNum = epidemics.length;
        let goodsNum = goods.length;
        return(
            <Card>
                <Row gutter={24}>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="求助信息数量"
                                value={helpTotalNum}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                                prefix={<Icon type="heart" />}
                                suffix="例"
                            />
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="求助信息未解决数量"
                                value={helpTotalNum -  helpOkNum}
                                // precision={2}
                                valueStyle={{ color: 'red' }}
                                prefix={<Icon type="heart" />}
                                suffix="例"
                            />
                        </Card>
                    </Col>
                </Row><br/>
                <Row gutter={24}>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="求助信息已解决数量"
                                value={helpOkNum}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                                prefix={<Icon type="heart" />}
                                suffix="例"
                            />
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="应急信息数量"
                                value={emergencyNum}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                                prefix={<Icon type="alert" />}
                                suffix="件"
                            />
                        </Card>
                    </Col>
                </Row><br/>
                <Row gutter={24}>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="应急资源数量"
                                value={goodsNum}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                                prefix={<Icon type="shop" />}
                                suffix="例"
                            />
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card>
                            <Statistic
                                title="核酸检测点数量"
                                value={epidemicNum}
                                // precision={2}
                                valueStyle={{ color: '#3f8600' }}
                                prefix={<Icon type="medicine-box" />}
                                suffix="个"
                            />
                        </Card>
                    </Col>
                </Row>
                {/*<Row gutter={8}>*/}
                {/*    <Col span={12}>*/}
                {/*        <Card  title='历史记录图'>*/}
                {/*            <ReactEcharts option={this.getOption(sales, stores)}  />*/}
                {/*        </Card>*/}
                {/*    </Col>*/}
                {/*    <Col span={12}>*/}
                {/*            <Card title='历史记录图'>*/}
                {/*                <ReactEcharts option={this.getOption1(sales, stores)} />*/}
                {/*            </Card>*/}
                {/*    </Col>*/}
                {/*</Row>*/}
                {/*<Row gutter={16}>*/}
                {/*</Row>*/}
            </Card>
        )
    }

}