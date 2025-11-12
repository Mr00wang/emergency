import React,{Component} from "react";
import PropTypes from "prop-types";
import {Card, Descriptions} from "antd";
import {formateDate} from "../../utils/dateUtils";
/*

 */

export default class ShowGoodsDetail extends Component{
    static propTypes = {
        record: PropTypes.object.isRequired
    };
    render() {
        const {record} = this.props;
        console.log(record);
        return(
            <Card>
                <Descriptions title="Goods Info">
                    <Descriptions.Item label="名称">{record.goods_name}</Descriptions.Item>
                    <Descriptions.Item label="数量">{record.goods_num}</Descriptions.Item>
                    <Descriptions.Item label="类型">{record.goods_type}</Descriptions.Item>
                    <Descriptions.Item label="描述">{record.goods_detail}</Descriptions.Item>
                    <Descriptions.Item label="来源">{record.goods_origin}</Descriptions.Item>
                    <Descriptions.Item label="去向">{record.goods_assign}</Descriptions.Item>
                    <Descriptions.Item label="创建时间">{formateDate(record.goods_time)}</Descriptions.Item>
                </Descriptions>
            </Card>
        )
    }

}