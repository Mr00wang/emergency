import React, {Component} from 'react'
import {
  Card,
  Button,
  Table,
  Modal,
  message, Icon
} from 'antd'
import {formateDate} from "../../../utils/dateUtils"
import LinkButton from "../../../component/link-button";
import {
  reqAddUser,
  reqUpdateUser,
  reqGetUsers,
  reqGetUsersByUserName,
  reqDeleteUser,
  reqGetRoles
} from "../../../api";
import UserForm from './user-form'
import JSEncrypt from "jsencrypt";
const encrypt = new JSEncrypt();
/*
用户路由
 */
export default class User extends Component {

  state = {
    users: [], // 所有用户列表
    roles: [], // 所有角色列表
    isShow: false, // 是否显示确认框
    loading: false,
    roleNames:[]
  };

  initColumns = () => {
    this.columns = [
      {
        title: '序号',
        render: (text, record, index) => `${index + 1}`
      },
      {
        title: '用户名',
        dataIndex: 'user_username'
      },
      {
        title: '姓名',
        dataIndex: 'user_name'
      },
      {
        title: '邮箱',
        dataIndex: 'user_email'
      },
      {
        title: '电话',
        dataIndex: 'user_phone'
      },
      {
        title: '注册时间',
        dataIndex: 'createTime',
        render: (item) => {
          return formateDate(item);
        }
      },
      {
        title: '所属角色',
        dataIndex: 'role_id',
        render: (role_id) => this.state.roleNames[role_id]
      },
      {
        title: '操作',
        render: (user) => (
          <span>
            <LinkButton onClick={() => this.showUpdate(user)}>修改</LinkButton>
            <LinkButton onClick={() => this.deleteUser(user)}>删除</LinkButton>
          </span>
        )
      },
    ]
  };

  /*
  根据role的数组, 生成包含所有角色名的对象(属性名用角色id值)
   */
  initRoleNames = (roles) => {
    const roleNames = roles.reduce((pre, role) => {
      pre[role._id] = role.role_name;
      return pre
    },[]);
    // 保存
    // this.roleNames = roleNames;
    this.setState({
      roleNames
    });
    console.log(roleNames)

  };

  /*
  显示添加界面
   */
  showAdd = () => {
    this.user = null;// 去除前面保存的user
    this.setState({isShow: true})
  };

  /*
  显示修改界面
   */
  showUpdate = (user) => {
    this.user = user;// 保存user
    this.setState({
      isShow: true
    })
  };

  /**
   * 删除指定用户
   * @param user
   */
  deleteUser = (user) => {
    Modal.confirm({
      title: `确认删除 ${user.user_name} 吗?`,
      onOk: async () => {
        const result = await reqDeleteUser(user._id);
        const {meta} = result;
        if(meta.state === 200) {
          message.success('删除用户成功!');
          this.getUsers()
        }
      }
    })
  };


  /*
  添加/更新用户
   */
  addOrUpdateUser = async () => {

    this.setState({isShow: false});

    // 1. 收集输入数据
    const {user_username, user_password, user_name, user_email, user_phone, role_id} = this.form.getFieldsValue();
    this.form.resetFields();

    // 如果是更新, 需要给user指定_id属性
    let request;
    if (this.user) {
      const _id = this.user._id;
      request = await reqUpdateUser(_id, user_username, user_name, user_email, user_phone, role_id);
      const {meta} = request;
      // 3. 更新列表显示
      if(meta.state === 200) {
        message.success("更新用户成功");
        this.getUsers()
      }else {
        message.error("更新用户失败");
      }
    } else {
      // 2. 提交添加的请求
      const key = `
                    -----BEGIN PUBLIC KEY-----
                    MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQC5DG9KNF11JTAKyZ5dRK/yD6JU
                    ZVGRRN+Wv3mKelSFJ0XJX4mFBOblIG/oNBxc+k8oHnsJZuIuQYzYpiumUqJEIIl7
                    lO3hVePgMO4gZXWV3Gki9oJUvuPXGes/Xmsl75rZRzCorDi04dSEDcXF8eJA+sQ2
                    +JvJ2WQG43ovTJQK1QIDAQAB
                    -----END PUBLIC KEY-----
                `;
      encrypt.setPublicKey(key);
      const passwordRight = encrypt.encrypt(user_password);
      console.log({user_username, passwordRight, user_name, user_email, user_phone, role_id});
      request = await reqAddUser(user_username, passwordRight, user_name, user_email, user_phone, role_id);
      const {meta} = request;
      // 3. 更新列表显示
      if(meta.state === 200) {
        message.success("添加用户成功");
        this.getUsers()
      }else {
        message.error("添加用户失败");
      }
    }

  };

  /**
   * 获取用户列表
   * @returns {Promise<void>}
   */
  getUsers = async () => {
    this.setState({loading:true});
    const result = await reqGetUsers();
    console.log(result);
    const {meta} = result;
    if (meta.state === 200) {
      const users = result.data;
      this.setState({
        users,
        loading: false
      })
    }
  };

  getRoles = async () => {
    const request = await reqGetRoles();
    const {meta} = request;
    if (meta.state === 200) {
      const roles = request.data;
      this.initRoleNames(roles);
      this.setState({
        roles
      })
    }
  };

  componentDidMount () {
    this.getUsers();
    this.getRoles();
  }

  componentWillMount () {
    this.initColumns()
  }

  render() {
    const {users, roles, isShow, loading} = this.state;
    const user = this.user || {};
    const title = (
        <Button type='primary' onClick={this.showAdd}>
          <Icon type='plus'/>
          <span>创建用户</span>
        </Button>
    );
    const extra = (
        <Button type="primary">
          <Icon type="download"/>
          <span>导出Excel</span>
        </Button>
    );
    return (
      <Card title={title} extra={extra}>
        <Table
          bordered
          rowKey='_id'
          dataSource={users}
          loading={loading}
          columns={this.columns}
          pagination={{defaultPageSize: 5, showQuickJumper: true, pageSizeOptions : [5,10,15,20]}}
        />

        <Modal
          title={user._id ? '修改用户' : '添加用户'}
          visible={isShow}
          onOk={this.addOrUpdateUser}
          onCancel={() => {
            this.form.resetFields();
            this.setState({isShow: false})
          }}
        >
          <UserForm
            setForm={form => this.form = form}
            roles={roles}
            user={user}
          />
        </Modal>
      </Card>
    )
  }
}