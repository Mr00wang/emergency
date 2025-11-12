import React,{Component} from 'react'
import {Button, Card, Col, Icon, Row, Statistic} from "antd"
import ReactEcharts from "echarts-for-react"
import {reqGetHelpInformation} from "../../../api";
/*
柱状图路由
 */
export default class LookHelp extends Component{
    state = {
        helps:[],
        helpOkNum:"",
        loading:false
    };

    /**
     * 获取
     * @returns {Promise<void>}
     */
    getHelpInformation = async () => {
        this.setState({loading:true});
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
                helpOkNum,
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
        this.getHelpInformation();
    }

    /*
    返回柱状图的配置对象
     */
    getOption = (helps) => {
        // const {helps} = this.state;
        //实现分组
        const type = this.groupBy(helps, 'help_type');

        let xAxisData = [];
        let yAxisData = [];
        for(let key in type){
            xAxisData.push(key);
            yAxisData.push(type[key].length);
            // console.log(key);
            // console.log(o[key]);//sunny  28  male  168
        }

        return {
            title: {
                text: '求助类型数据统计'
            },
            tooltip: {},
            legend: {
                data:['求助类型']
            },
            xAxis: {
                data: xAxisData
            },
            yAxis: {},
            series: [{
                name: '求助件数',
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
        this.getHelpInformation()
    }

    render() {
        const {helps, helpOkNum} = this.state;

        let helpTotalNum = helps.length;
        return (
            <div>

                <Card>
                    {/*<Button type='primary' onClick={this.update}>更新</Button>*/}
                    <Col span={8}>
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
                    <Col span={8} style={{paddingLeft: 8}}>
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
                        <Col span={8} style={{paddingLeft: 8}}>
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

                   <br/>
                </Card>

                <Card>
                    <ReactEcharts option={this.getOption(helps)} />
                </Card>

            </div>
        )
    }
}