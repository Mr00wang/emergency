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
class GoodsForm extends PureComponent {
  static propTypes = {
    setForm: PropTypes.func.isRequired, // 用来传递form对象的函数
    goods: PropTypes.object
  };

  componentWillMount () {
    this.props.setForm(this.props.form)
  }

  render() {
    const {goods} = this.props;
    const { getFieldDecorator } = this.props.form;
    // 指定Item布局的配置对象
    const formItemLayout = {
      labelCol: { span: 4 },  // 左侧label的宽度
      wrapperCol: { span: 15 }, // 右侧包裹的宽度
    };

    return (
      <Form {...formItemLayout}>
        <Item label='资源名称'>
            {
                getFieldDecorator('goods_name', {
                    initialValue: goods.goods_name,
                    rules:[
                      {required: true, message: "资源名称必须填写"}
                    ]
                })(
                    <Input placeholder='请输入资源名称'/>
                )
            }
        </Item>
          <Item label='资源数量'>
              {
                  getFieldDecorator('goods_num', {
                      initialValue: goods.goods_num,
                      rules:[
                        {required: true, message: "资源数量必须填写"}
                      ]
                  })(
                      <Input placeholder='请输入资源数量'/>
                  )
              }
          </Item>
          <Item label='资源类型'>
              {
                  getFieldDecorator('goods_type', {
                      initialValue: goods.goods_type,
                      rules:[
                          {required: true, message: "资源类型必须填写"}
                      ]
                  })(
                      <Input placeholder='请输入资源类型'/>
                  )
              }
          </Item>
        <Item label='资源描述'>
          {
            getFieldDecorator('goods_detail', {
              initialValue: goods.goods_detail,
                rules:[
                    {required: true, message: "资源描述必须填写"}
                ]
            })(
                <Input placeholder='请输入资源描述'/>
            )
          }
        </Item>

        <Item label='资源来源'>
          {
            getFieldDecorator('goods_origin', {
              initialValue: goods.goods_origin,
                rules:[
                    {required: true, message: "资源来源必须填写"}
                ]
            })(
              <Input placeholder='请输入资源来源'/>
            )
          }
        </Item>
        <Item label='分配去向'>
          {
              getFieldDecorator('goods_assign', {
                  initialValue: goods.goods_assign,
                  rules:[
                      {required: true, message: "分配去向必须填写"}
                  ]
              })(
                  <Input placeholder='请输入分配去向'/>
              )
          }
        </Item>
          <Item label='负责人'>
              {
                  getFieldDecorator('goods_people', {
                      initialValue: goods.goods_people,
                      rules:[
                          {required: true, message: "负责人必须填写"}
                      ]
                  })(
                      <Input placeholder='请输入负责人'/>
                  )
              }
          </Item>
      </Form>
    )
  }
}
export default Form.create()(GoodsForm)