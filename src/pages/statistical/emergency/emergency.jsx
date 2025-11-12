import React,{Component} from 'react'
import {Button, Card} from "antd"
import ReactEcharts from "echarts-for-react"
import {reqGetEmergencyInformation} from "../../../api";
/*
柱状图路由
 */
export default class Emergency extends Component{
    state = {
        emergencys:[]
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

    componentDidMount() {
        this.getEmergencyInformation()
    }

    //进行类型分组
    groupBy = (arr, property) => {
        return arr.reduce(function(memo, x) {
            if (!memo[x[property]]) { memo[x[property]] = []; }
            memo[x[property]].push(x);
            return memo;
        }, {});
    };
    /*
    返回柱状图的配置对象
     */
    getOption = (emergencys) => {
        const type = this.groupBy(emergencys, 'emergency_type');

        let xAxisData = [];
        let yAxisData = [];
        for(let key in type){
            xAxisData.push(key);
            yAxisData.push(type[key].length);
        }
        return {
            title: {
                text: '应急信息类型统计'
            },
            tooltip: {},
            legend: {
                data:["类型"]
            },
            xAxis: {
                data: xAxisData
            },
            yAxis: {},
            series: [{
                name: '应急信息数量',
                type: 'bar',
                data: yAxisData,
                backgroundStyle: {
                    color: 'rgba(180, 180, 180, 0.2)'
                },
                color: '#1890ff'
            }]
        }
    }

    update = () => {
        this.getEmergencyInformation()
    }

    render() {
        const {emergencys} = this.state;
        const title = (
            <Button type='primary' onClick={this.update}>更新</Button>
        )
        return (
            <div>
                <Card title={title}>
                    <ReactEcharts option={this.getOption(emergencys)} />
                </Card>

            </div>
        )
    }
}