import React,{Component} from "react";
import PropTypes from "prop-types";
import {Card, Descriptions} from "antd";
import {formateDate} from "../../utils/dateUtils";
/*

 */

export default class ShowMessage extends Component{
    static propTypes = {
        record: PropTypes.object.isRequired
    };
    render() {
        const {record} = this.props;
        console.log(record);
        return(
            <Card>
                <Descriptions title="User Info" layout="vertical">
                    <Descriptions.Item label="姓名">{record.volunteer_name}</Descriptions.Item>
                    <Descriptions.Item label="电话">{record.volunteer_phone}</Descriptions.Item>
                    <Descriptions.Item label="地址">{record.volunteer_address}</Descriptions.Item>
                    <Descriptions.Item label="申请时间">{formateDate(record.volunteer_time)}</Descriptions.Item>
                </Descriptions>
            </Card>
        )
    }

}