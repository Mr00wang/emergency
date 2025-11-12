import React, {PureComponent} from 'react'
import PropTypes from 'prop-types'
import {
  Form,
  Select,
  Input,
    Upload,
    Icon
    // TextArea
} from 'antd'
import TextArea from "antd/es/input/TextArea";

const Item = Form.Item;
const Option = Select.Option;

/*
添加/修改用户的form组件
 */
class EmergencyForm extends PureComponent {
  static propTypes = {
    setForm: PropTypes.func.isRequired, // 用来传递form对象的函数
    emergency: PropTypes.object
  };

  state = {
    loading: false,
    imageUrl:"",
  }

  componentWillMount () {
    this.props.setForm(this.props.form)
  }

  render() {
    const {emergency} = this.props;
    const { getFieldDecorator } = this.props.form;
    // 指定Item布局的配置对象
    const formItemLayout = {
      labelCol: { span: 6 },  // 左侧label的宽度
      wrapperCol: { span: 16 }, // 右侧包裹的宽度
    };
    const uploadButton = (
        <div>
          <Icon type={this.state.loading ? 'loading' : 'plus'} />
          <div className="ant-upload-text">Upload</div>
        </div>
    );
    const { imageUrl } = this.state;

    return (
      <Form {...formItemLayout}>
        <Item label='应急信息标题'>
            {
                getFieldDecorator('emergency_title', {
                    initialValue: emergency.emergency_title,
                    rules:[
                      {required: true, message: "应急信息标题必须填写"}
                    ]
                })(
                    <Input placeholder='请输入应急信息标题'/>
                )
            }
        </Item>
          <Item label='应急信息类型'>
              {
                  getFieldDecorator('emergency_type', {
                      rules:[
                        {required: true, message: "应急信息类型必须选择"}
                      ]
                  })(
                      <Select onChange={this.handleChange} placeholder="请选择应急信息类型" defaultValue={emergency.emergency_type}
                              style={{width: 150, marginLeft: 8}}>
                          <Option value="疫情防控">疫情防控</Option>
                          <Option value="自然灾害">自然灾害</Option>
                          <Option value="电信反炸">电信反炸</Option>
                          <Option value="交通出行">交通出行</Option>
                          <Option value="生活设施">生活设施</Option>
                          <Option value="消费投诉">消费投诉</Option>
                      </Select>
                  )
              }
          </Item>
          <Item label='应急信息链接'>
              {
                  getFieldDecorator('emergency_context', {
                      initialValue: emergency.emergency_context,
                  })(
                      <Input placeholder='应急信息链接'/>
                  )
              }
          </Item>
        {/*<Item label='应急信息内容详情'>*/}
        {/*  {*/}
        {/*    getFieldDecorator('emergency_detail', {*/}
        {/*      initialValue: emergency.emergency_detail,*/}
        {/*    })(*/}
        {/*        <TextArea placeholder='请输入应急信息内容'/>*/}
        {/*    )*/}
        {/*  }*/}
        {/*</Item>*/}

        {/*<Item label='图片'>*/}
        {/*  {*/}
        {/*    getFieldDecorator('emergency_picture', {*/}
        {/*      // initialValue: goods.goods_origin,*/}
        {/*    })(*/}
        {/*        <Upload*/}
        {/*            name="avatar"*/}
        {/*            listType="picture-card"*/}
        {/*            className="avatar-uploader"*/}
        {/*            showUploadList={false}*/}
        {/*            action="https://wozhenhaokan.xyz:666/upload"*/}
        {/*            // beforeUpload={beforeUpload}*/}
        {/*            // onChange={this.handleChange}*/}
        {/*        >*/}
        {/*            {imageUrl ? <img src={imageUrl} alt="avatar" style={{ width: '100%' }} /> : uploadButton}*/}
        {/*        </Upload>*/}
        {/*    )*/}
        {/*  }*/}
        {/*</Item>*/}
      </Form>
    )
  }
}
export default Form.create()(EmergencyForm)