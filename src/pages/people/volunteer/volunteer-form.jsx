import React, {PureComponent} from 'react'
import PropTypes from 'prop-types'
import {
  Form,
  Select,
  Input
} from 'antd'

const Item = Form.Item;
const Option = Select.Option;

/*
添加/修改用户的form组件
 */
class VolunteerForm extends PureComponent {
  static propTypes = {
    setForm: PropTypes.func.isRequired, // 用来传递form对象的函数
    volunteer: PropTypes.object
  };

  componentWillMount () {
    this.props.setForm(this.props.form)
  }

  render() {
    const {volunteer} = this.props;
    const { getFieldDecorator } = this.props.form;
    // 指定Item布局的配置对象
    const formItemLayout = {
      labelCol: { span: 4 },  // 左侧label的宽度
      wrapperCol: { span: 15 }, // 右侧包裹的宽度
    };

    return (
      <Form {...formItemLayout}>
        <Item label='姓名'>
            {
                getFieldDecorator('volunteer_name', {
                    initialValue: volunteer.volunteer_name,
                })(
                    <Input placeholder='请输入姓名'/>
                )
            }
        </Item>
        <Item label='手机号'>
          {
            getFieldDecorator('volunteer_phone', {
              initialValue: volunteer.volunteer_phone,
            })(
              <Input placeholder='请输入手机号'/>
            )
          }
        </Item>
        <Item label='地址'>
          {
              getFieldDecorator('volunteer_address', {
                  initialValue: volunteer.volunteer_address,
              })(
                  <Input placeholder='请输入地址'/>
              )
          }
        </Item>
      </Form>
    )
  }
}

export default Form.create()(VolunteerForm)