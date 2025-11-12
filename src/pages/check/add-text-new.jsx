import React, {Component} from 'react'
import PropTypes from 'prop-types'
import {
    Form,
    Input
} from 'antd'

const Item = Form.Item;

/*
添加分类的form组件
 */
class AddTextNew extends Component {

    static propTypes = {
        setForm: PropTypes.func.isRequired, // 用来传递form对象的函数
    };

    componentWillMount () {
        this.props.setForm(this.props.form)
    }
    render() {
        const { getFieldDecorator } = this.props.form;
        // 指定Item布局的配置对象
        const formItemLayout = {
            labelCol: { span: 6 },  // 左侧label的宽度
            wrapperCol: { span: 15 }, // 右侧包裹的宽度
        };

        return (
            <Form>
                <Item label='审核备注' {...formItemLayout}>
                    {
                        getFieldDecorator('check_text', {
                            rules: [
                                {required: true, message: '审核备注必须输入'}
                            ]
                        })(
                            <Input placeholder='请输入审核备注'/>
                        )
                    }
                </Item>
                <Item label='紧急程度设置' {...formItemLayout}>
                    {
                        getFieldDecorator('urgency', {
                            rules: [
                                {required: true, message: '紧急程度必须设置'}
                            ]
                        })(
                            <Input placeholder='请输入紧急程度'/>
                        )
                    }
                </Item>
            </Form>
        )
    }
}

export default Form.create()(AddTextNew)