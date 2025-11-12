import React,{Component} from 'react'
import {Button, Card, Col, Icon, Row, Statistic} from "antd"
import ReactEcharts from "echarts-for-react"
import {reqGetGoodsInformation} from "../../../api";
/*
柱状图路由
 */
export default class Goods extends Component{
    state = {
        goods:[]// 库存的数组
    };

    //进行类型分组
    groupBy = (arr, property) => {
        return arr.reduce(function(memo, x) {
            if (!memo[x[property]]) { memo[x[property]] = []; }
            memo[x[property]].push(x);
            return memo;
        }, {});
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
        this.getGoods()
    }

    /*
      返回柱状图的配置对象
       */
    getOption1 = (goods) => {
        const type = this.groupBy(goods, 'goods_type');

        let xAxisData = [];
        let yAxisData = [];
        for(let key in type){
            xAxisData.push(key);
            yAxisData.push(type[key].length);
        }
        return {
            title: {
                text: '应急资源类型'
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
                name: '应急信息类别数量',
                type: 'bar',
                data: yAxisData,
                backgroundStyle: {
                    color: 'rgba(180, 180, 180, 0.2)'
                },
                color: '#1890ff'
            }]
        }
    };

    /*
     返回柱状图的配置对象
      */
    getOption2 = (goods) => {
        const type = this.groupBy(goods, 'goods_name');

        let xAxisData = [];
        let yAxisData = [];
        for(let key in type){
            xAxisData.push(key);
            const data = type[key];
            let sum = 0;
            data.map(item => {
                sum += parseInt(item.goods_num);
            });
            yAxisData.push(sum);
        }
        return {
            title: {
                text: '应急资源名称'
            },
            tooltip: {},
            legend: {
                data:["名称"]
            },
            xAxis: {
                data: xAxisData
            },
            yAxis: {},
            series: [{
                name: '应急信息名称数量',
                type: 'line',
                data: yAxisData
            }]
        }
    };

    update = () => {
        this.getGoods()
    }

    render() {
        const {goods} = this.state;
        const title = (
            <Button type='primary' onClick={this.update}>更新</Button>
        )
        return (
            <Card title={title}>
                <Row gutter={24}>
                    <Col span={12}>
                        <Card>
                            <ReactEcharts option={this.getOption1(goods)} />
                        </Card>
                    </Col>
                    <Col span={12}>
                        <Card>
                            <ReactEcharts option={this.getOption2(goods)} />
                        </Card>
                    </Col>
                </Row><br/>
            </Card>
        )
    }
}