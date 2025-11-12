import React,{Component} from 'react'
import {Button, Card, Col, Icon, Row, Statistic} from "antd"
import ReactEcharts from "echarts-for-react"
import {reqGetEpidemicDetect} from "../../../api";
/*
柱状图路由
 */
export default class StatisticalEpidemicDetect extends Component{
    state = {
        epidemics:[],
        epidemicOkNum:"",
        epidemicOverNum:"",
        epidemicWaitNum:"",
        loading:false
    };

    /**
     * 获取
     * @returns {Promise<void>}
     */
    getEpidemics = async () => {
        this.setState({loading:true});
        const request = await reqGetEpidemicDetect();
        // console.log(request);
        const {meta} = request;
        if (meta.state === 200) {
            let epidemics = request.data;
            console.log(epidemics);
            let nowTime = Date.now();
            let stateOK = epidemics.filter((item) =>
                item.epidemic_endTime > nowTime && item.epidemic_startTime < nowTime
            );
            let stateOver = epidemics.filter((item) =>
                item.epidemic_endTime < nowTime
            );
            let stateWait = epidemics.filter((item) =>
                item.epidemic_startTime < nowTime
            );
            console.log(stateOK)
            let epidemicOkNum = stateOK.length;
            let epidemicOverNum = stateOver.length
            let epidemiceWaitNum = stateWait.length
            this.setState({
                epidemics,
                epidemicOkNum,
                epidemicOverNum,
                epidemiceWaitNum,
                loading:false
            })
        }
    };



    //进行类型分组
    groupBy = (arr, property) => {
        return arr.reduce(function(memo, x) {
            if (!memo[x[property]]) { memo[x[property]] = []; }
            memo[x[property]].push(x);
            return memo;
        }, {});
    };

    componentDidMount() {
        this.getEpidemics();
    }

    /*
    返回柱状图的配置对象
     */
    getOption = () => {
        // const {helps} = this.state;
        //实现分组
        const {epidemicOverNum, epidemicWaitNum, epidemicOkNum} = this.state
        // const type = this.groupBy(helps, 'help_type');

        let xAxisData = ["正在进行","还未开始","已经结束"];
        let yAxisData = [epidemicOkNum, epidemicWaitNum, epidemicOverNum];
        // for(let key in type){
        //     xAxisData.push(key);
        //     yAxisData.push(type[key].length);
        //     // console.log(key);
        //     // console.log(o[key]);//sunny  28  male  168
        // }

        return {
            title: {
                text: '核酸检测点数据统计'
            },
            tooltip: {},
            legend: {
                data:['检测点状态']
            },
            xAxis: {
                data: xAxisData
            },
            yAxis: {},
            series: [{
                name: '检测点数量',
                type: 'bar',
                data: yAxisData,
                showBackground: true,
                backgroundStyle: {
                    color: 'rgba(180, 180, 180, 0.2)'
                },
                color: '#1890ff'
            }]
        }
    };

    update = () => {
        this.getEpidemics()
    }

    render() {
        const {epidemics,epidemicOkNum,epidemicOverNum,epidemicWaitNum} = this.state;

        // let helpTotalNum = helps.length;
        const title = (
            <Button type='primary' onClick={this.update}>更新</Button>
        )
        return (
            <div>

                <Card title={title}>
                    {/*<Button type='primary' onClick={this.update}>更新</Button>*/}
                    <Col span={8}>
                        <Card>
                            <Statistic
                                title="检测点正在进行检测数量"
                                value={epidemicOkNum}
                                // precision={2}
                                valueStyle={{ color: 'green' }}
                                prefix={<Icon type="medicine-box" />}
                                suffix="个"
                            />
                        </Card>
                    </Col>
                    <Col span={8} style={{paddingLeft: 8}}>
                        <Card>
                            <Statistic
                                title="检测点还未开始检测数量"
                                value={epidemicWaitNum}
                                // precision={2}
                                valueStyle={{ color: '#1890ff' }}
                                prefix={<Icon type="medicine-box" />}
                                suffix="个"
                            />
                        </Card>
                    </Col>
                    <Col span={8} style={{paddingLeft: 8}}>
                        <Card>
                            <Statistic
                                title="检测点已经结束检测数量"
                                value={epidemicOverNum}
                                // precision={2}
                                valueStyle={{ color: 'red' }}
                                prefix={<Icon type="medicine-box" />}
                                suffix="个"
                            />
                        </Card>
                    </Col>

                    <br/>
                </Card>

                <Card>
                    <ReactEcharts option={this.getOption()} />
                </Card>

            </div>
        )
    }
}