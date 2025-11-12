import React,{Component} from "react";
import {Button, Card, Icon, List, message, Tag, Input, Modal} from "antd";
import {reqGetEpidemicDetect, reqGetEpidemicDetectByName} from "../../../api";
import {formateDate} from "../../../utils/dateUtils";
import EpidemicMapComponent from "../../../component/map/EpidemicMapComponent";
import {PhotoProvider, PhotoView} from "react-photo-view";

const { Search } = Input;
/*

 */

export default class EpidemicDetect extends Component{
    state = {
        epidemics:[],
        epidemicName:"",
        loading:false,
        isShow:false,
        showMap:false
    };

    getEpidemicDetect = async () => {
      this.setState({loading: true});
      const request = await reqGetEpidemicDetect();
      const {meta} = request;
      if (meta.state === 200) {
          const epidemics = request.data;
          let newEpidemics = epidemics.filter(item => item.check_id.check_status === 1);
          this.setState({
              epidemics:epidemics,
              loading: false
          })
      } else {
          message.error(meta.msg);
      }
    };

    /**
     *
     * @param value
     * @returns {Promise<void>}
     */
    searchByName = async (value) => {
        this.setState({loading:true});
        const request = await reqGetEpidemicDetectByName(value);
        const {meta} = request;
        if (meta.code === 200) {
            const epidemics = request.data;
            this.setState({
                epidemics,
                loading : false
            })
        }else {
            message.error(meta.msg);
        }
    };

    showMapModel = (item) => {
        this.record = item;
        this.setState({
            showMap:true
        })
    };

    handleCancel = () => {
        // 隐藏确认框
        this.setState({
            showMap: false
        })
    };

    componentDidMount() {
        this.getEpidemicDetect();
    }

    render() {
        const {epidemics, loading, showMap} = this.state;
        const record = this.record || {};
        const title = (
            <div>
                <Search
                    style={{width: 300}}
                    placeholder="输入核酸检测点名称搜索"
                    enterButton="Search"
                    // size="large"
                    onSearch={value => this.searchByName(value)}
                />
            </div>
        );
        return(
            <Card title={title}>
                <List
                    itemLayout="vertical"
                    size="large"
                    pagination={{
                        onChange: page => {
                            console.log(page);
                        },
                        pageSize: 3,
                    }}
                    loading={loading}
                    style={{fontSize: 18}}
                    dataSource={epidemics}
                    renderItem={item => {
                        let nowTime = Date.now();
                        // const {check_id} = item;
                        // console.log(item);
                        // const status = check_id.check_status;
                        let text;
                        let color;
                        if (item.epidemic_endTime > nowTime && item.epidemic_startTime < nowTime) {
                            text = "检测正在进行";
                            color = "green"
                        } else if (item.epidemic_endTime < nowTime) {
                            text = "检测已结束";
                            color = "red"
                        } else if (item.epidemic_startTime < nowTime){
                            text = "检测未开始";
                            color = "blue"
                        }
                        // let text;
                        // let color;
                        // if (status === 0) {
                        //     text = "未审核";
                        //     color = "green"
                        // } else if (status === 1) {
                        //     text = "审核已通过";
                        //     color = "blue"
                        // } else {
                        //     text = "审核未通过";
                        //     color = "red"
                        // }

                        return (
                            <List.Item
                                key={item._id}
                                style={{fontSize: 16}}
                                actions={[
                                    <Button type='link' onClick={() => this.showMapModel(item)}>
                                        <Icon type="compass" style={{marginRight:5,fontSize:16}}/>
                                        <span style={{fontSize: 16}}>地图</span>
                                    </Button>,
                                    <Button type='link'>
                                        <Icon type="edit" style={{marginRight:5,fontSize:16}}/>
                                        <span style={{fontSize: 16}}>修改</span>
                                    </Button>,
                                    <Button type='link'>
                                        <Icon type="delete" style={{fontSize:16}}/>
                                        <span style={{fontSize: 16}}>删除</span>
                                    </Button>
                                ]}
                                extra={
                                    <PhotoProvider>
                                        <PhotoView
                                            src={item.epidemic_picture}
                                        >
                                            <img
                                                src={item.epidemic_picture}
                                                style={{ objectFit: 'cover' }}
                                                style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                                alt="picture" />
                                        </PhotoView>
                                    </PhotoProvider>
                                    // <img
                                    //     style={{width: 180, height:180, border: "3px solid #F0F2F5"}}
                                    //     alt="logo"
                                    //     src={item.epidemic_picture}
                                    // />
                                }
                            >
                                <List.Item.Meta
                                    title={<div>
                                            <span style={{fontSize: 20,fontWeight:'bold', marginRight: 10}}>{`${item.epidemic_name}`}</span>
                                            <Tag color='purple' style={{fontSize: 14}}>
                                                目前预计等待人数：{item.epidemic_totalPeople}人
                                            </Tag>
                                          </div>}
                                    description={
                                        <div>
                                            <span style={{marginRight: 15}}>
                                                <span style={{fontWeight:'bold', marginRight:5}}>地点：</span>
                                                {item.epidemic_address}
                                            </span>
                                            {/*<span>*/}
                                            {/*    <span style={{fontWeight:'bold', marginRight:5}}>审核状态：</span>*/}
                                            {/*     <Tag color={color} style={{fontSize: 14}}>*/}
                                            {/*        {text}*/}
                                            {/*    </Tag>*/}
                                            {/*</span>*/}
                                            <span>
                                                <span style={{fontWeight:'bold', marginRight:5}}>检测状态：</span>
                                                 <Tag color={color} style={{fontSize: 14}}>
                                                    {text}
                                                </Tag>
                                            </span>
                                        </div>
                                    }
                                />
                                <span style={{marginRight: 5, fontWeight: 'bold'}}>开始时间：</span>{formateDate(item.epidemic_startTime)}
                                <span style={{marginLeft: 15, fontWeight: 'bold'}}>结束时间：</span>{formateDate(item.epidemic_endTime)}
                                <br/><br/>
                                <span style={{marginRight: 5, fontWeight: 'bold'}}>注意事项：</span>{item.epidemic_illustrate}
                                <br/>
                            </List.Item>
                        )}}
                />
                <Modal
                    title="查看核酸检测点位置信息"
                    visible={showMap}
                    onOk={this.handleCancel}
                    onCancel={this.handleCancel}
                    width="1200px"
                    maskClosable={true}
                    style={{ top: 20 }}
                    destroyOnClose={true}
                >
                    <EpidemicMapComponent record={record}/>
                </Modal>
            </Card>
        )
    }

}