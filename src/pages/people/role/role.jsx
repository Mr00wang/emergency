import React, {Component} from 'react'
import {
    Card,
    Button,
    Table,
    Modal,
    message, Icon
} from 'antd'
import {formateDate} from "../../../utils/dateUtils"
import memoryUtils from "../../../utils/memoryUtils";
import storageUtils from "../../../utils/storageUtils";
import LinkButton from "../../../component/link-button";
import {
    reqAddRole, reqDeleteRole,
    reqGetRoles, reqUpdateRole
} from "../../../api";
import AddForm from "./add-form";
import AuthForm from "./auth-form";
/*
用户路由
 */
export default class Role extends Component {

    state = {
        roles: [], // 所有角色的列表
        role: {}, // 选中的role
        isShowAdd: false, // 是否显示添加界面
        isShowAuth: false, // 是否显示设置权限界面
        loading:false
    };

    constructor (props) {
        super(props);
        this.auth = React.createRef()
    }


    initColumns = () => {
        this.columns = [
            {
                title: '序号',
                render: (text, record, index) => `${index + 1}`
            },
            {
                title: '用户名',
                dataIndex: 'role_name'
            },
            {
                title: '创建时间',
                dataIndex: 'createTime',
                render: (item) => {
                    return formateDate(item);
                }
            },
            {
                title: '授权人',
                dataIndex: 'auth_name'
            },
            {
                title: '授权时间',
                dataIndex: 'auth_time',
                render: (item) => {
                    return formateDate(item);
                }
            },
            {
                title: '操作',
                render: (role) => (
                    <span>
                        <LinkButton onClick={() => this.showUpdate(role)}>修改</LinkButton>
                        <LinkButton onClick={() => this.deleteRole(role)}>删除</LinkButton>
                    </span>
                )
            },
        ]
    };

    onRow = (role) => {
        return {
            onClick: event => { // 点击行
                console.log('row onClick()', role);
                // alert('点击行')
                this.setState({
                    role
                })
            },
        }
    };

    /**
     *
     */
    addRole = () => {
        // 进行表单验证, 只能通过了才向下处理
        this.form.validateFields(async (error, values) => {
            if (!error) {
                // 隐藏确认框
                this.setState({
                    isShowAdd: false
                });
                // 收集输入数据
                const {roleName} = values;
                this.form.resetFields();
                // 请求添加
                const request = await reqAddRole(roleName);
                const {meta} = request;
                // 根据结果提示/更新列表显示
                if (meta.state === 200) {
                    message.success('添加角色成功');
                    // this.getRoles()
                    // 新产生的角色
                    const role = request.data;
                    // 更新roles状态: 基于原本状态数据更新
                    this.setState(state => ({
                        roles: [...state.roles, role]
                    }))
                } else {
                    message.success('添加角色失败')
                }
            }
        })
    };

    /**
     *
     * @returns {Promise<void>}
     */
    updateRole = async () => {
        // 隐藏确认框
        this.setState({
            isShowAuth: false
        });

        let {_id, role_name} = this.state.role;
        // 得到最新的menus
        const menus = this.auth.current.getMenus();
        console.log(menus)
        const role_menu = menus;
        const auth_time = Date.now();
        const auth_name = memoryUtils.user.user_username;

        // 请求更新
        const request = await reqUpdateRole(_id, role_name, role_menu, auth_name, auth_time);
        const {meta} = request;
        if (meta.state === 200) {
            // this.getRoles()
            // 如果当前更新的是自己角色的权限, 强制退出
            if (_id === memoryUtils.user.role_id) {
                memoryUtils.user = {};
                storageUtils.removeUser();
                this.props.history.replace('/login');
                message.success('当前用户角色权限成功')
            } else {
                message.success('设置角色权限成功');
                this.getRoles();
            }
        }
    };

    /**
     * 删除指定用户
     * @param user
     */
    deleteRole = (role) => {
        console.log(role._id);
        Modal.confirm({
            title: `确认删除 ${role.role_name} 吗?`,
            onOk: async () => {
                const result = await reqDeleteRole(role._id);
                const {meta} = result;
                if(meta.state === 200) {
                    message.success('删除用户成功!');
                    this.getRoles();
                }
            }
        })
    };

    /**
     * 获取角色列表
     * @returns {Promise<void>}
     */
    getRoles = async () => {
        this.setState({loading:true});
        const request = await reqGetRoles();
        const {meta} = request;
        if (meta.state === 200) {
            const roles = request.data;
            this.setState({
                roles,
                loading: false
            })
        }
    };

    componentDidMount () {
        this.getRoles();
    }

    componentWillMount () {
        this.initColumns()
    }

    render() {
        const {roles, role, isShowAdd, isShowAuth, loading} = this.state;
        const title = (
            <div>
                <Button type='primary' onClick={() => this.setState({isShowAdd: true})}>
                    <Icon type='plus'/>
                    <span>创建角色</span>
                </Button>
            </div>
        );
        const extra = (
            <div>
                <Button type='primary'
                        disabled={!role._id}
                        onClick={() => this.setState({isShowAuth: true})}
                        style={{marginRight: 10}}
                >
                    <Icon type='lock'/>
                    <span>设置角色权限</span>
                </Button>
                <Button type="primary">
                    <Icon type="download"/>
                    <span>导出Excel</span>
                </Button>
            </div>
        );
        return (
            <Card title={title} extra={extra}>
                <Table
                    bordered
                    rowKey='_id'
                    dataSource={roles}
                    loading={loading}
                    columns={this.columns}
                    pagination={{defaultPageSize: 5, showQuickJumper: true, pageSizeOptions : [5,10,15,20]}}
                    rowSelection={{
                        type: 'radio',
                        selectedRowKeys: [role._id],
                        onSelect: (role) => { // 选择某个radio时回调
                            this.setState({
                                role
                            })
                        }

                    }}
                    onRow={this.onRow}
                />

                <Modal
                    title="添加角色"
                    visible={isShowAdd}
                    onOk={this.addRole}
                    onCancel={() => {
                        this.setState({isShowAdd: false})
                        this.form.resetFields()
                    }}
                >
                    <AddForm
                        setForm={(form) => this.form = form}
                    />
                </Modal>

                <Modal
                    title="设置角色权限"
                    visible={isShowAuth}
                    onOk={this.updateRole}
                    onCancel={() => {
                        this.setState({isShowAuth: false})
                    }}
                >
                    <AuthForm ref={this.auth} role={role}/>
                </Modal>
            </Card>
        )
    }
}