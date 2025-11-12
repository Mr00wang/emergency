import React, {Component} from "react";
import {Button, Card, Icon, List, Tag} from "antd";
import LinkButton from "../../../component/link-button";
import {formateDate} from "../../../utils/dateUtils";

/*

 */

export default class EmergencyDetail extends Component {

    state = {
        emergency: [this.props.location.state.item],
        loading: false
    };

    render() {
        const {emergency, loading} = this.state;
        console.log(emergency);
        const title = (
            <span>
                <span>应急信息</span>
                <LinkButton onClick={() => this.props.history.goBack()}>
                     <Icon type="arrow-left" style={{marginRight: 5}}/>
                </LinkButton>
                <span>{emergency[0].emergency_title}</span>
            </span>
        );
        return (
            <Card title={title}>
                <List
                    itemLayout="vertical"
                    size="large"
                    style={{fontSize: 20}}
                    loading={loading}
                    dataSource={emergency}
                    renderItem={item => {
                        const {check_id} = item;
                        const status = check_id.check_status;
                        let text;
                        let color;
                        if (status === 0) {
                            text = "未审核";
                            color = "green"
                        } else if (status === 1) {
                            text = "审核已通过";
                            color = "blue"
                        } else {
                            text = "审核未通过";
                            color = "red"
                        }
                        return (
                            <List.Item
                                key={item._id}
                                style={{fontSize: 18}}
                                actions={[
                                    <Button type='link'>
                                        <Icon type="edit" style={{marginRight: 5, fontSize: 16}}/>
                                        <span style={{fontSize: 16}}>修改</span>
                                    </Button>,
                                    <Button type='link'>
                                        <Icon type="delete" style={{fontSize: 16}}/>
                                        <span style={{fontSize: 16}}>删除</span>
                                    </Button>
                                ]}
                                extra={
                                    <img
                                        style={{width: 180, height: 180, border: "3px solid #F0F2F5"}}
                                        alt="logo"
                                        src={item.emergency_picture}
                                    />
                                }
                            >
                                <List.Item.Meta
                                    title={
                                        <span style={{fontSize: 20, fontWeight: 'bold'}}>
                                            {item.emergency_title}
                                            </span>
                                    }
                                    description={
                                        <div>
                                        <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>类型：</span>
                                            <Tag color='cyan'>{item.emergency_type}</Tag>
                                        </span>
                                        <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>紧急度：</span>
                                            <Tag color='cyan'>{item.emergency_emergency}</Tag>
                                        </span>
                                        <span style={{marginRight: 10}}>
                                            <span style={{marginRight: 5}}>审核状态：</span>
                                            <Tag color={color}>{text}</Tag>
                                        </span>
                                            <span style={{marginRight: 8}}>
                                            <span style={{marginRight: 5}}>发布时间：</span>
                                                {formateDate(item.emergency_time)}
                                        </span>
                                        </div>
                                    }
                                />
                                <br/>
                                {item.emergency_context}
                                <br/>
                            </List.Item>
                        )
                    }}
                />
            </Card>
        )
    }

}