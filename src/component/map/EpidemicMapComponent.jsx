import React,{Component} from "react";
import {InfoWindow, Map, Marker} from "react-amap";
import PropTypes from 'prop-types'
import {Tag} from "antd";
import './index.less'
import {formateDate} from "../../utils/dateUtils";
import {PhotoProvider, PhotoView} from "react-photo-view";

/*

 */

export default class EpidemicMapComponent extends Component{
    state = {
        plugins:[
            'ToolBar'
        ],
        visible: true,
        offset: [0, -32],
        size: {
            width: 450,
            height: 240,
        },

    };

    static propTypes = {
        record: PropTypes.object.isRequired,
    };

    toggleVisible() {
        this.setState({
            visible: !this.state.visible
        })
    }

    render() {
        const {plugins} = this.state;
        const {record} = this.props;
        let nowTime = Date.now();
        // const {check_id} = item;
        // console.log(item);
        // const status = check_id.check_status;
        let text;
        let color;
        if (record.epidemic_endTime > nowTime && record.epidemic_startTime < nowTime) {
            text = "检测正在进行";
            color = "green"
        } else if (record.epidemic_endTime < nowTime) {
            text = "检测已结束";
            color = "red"
        } else if (record.epidemic_startTime < nowTime){
            text = "检测未开始";
            color = "blue"
        }
        // const {check_id} = record;
        // const status = check_id.check_status;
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
        this.windowEvents = {
            created: (iw) => {console.log(iw)},
            open: () => {console.log('InfoWindow opened')},
            close: () => {console.log('InfoWindow closed')},
            change: () => {console.log('InfoWindow prop changed')},
        };
        this.markerEvents = {
            click: () => {
                // console.log('marker clicked!')
                this.toggleVisible();
            }
        };
        const markerPosition = {
            longitude: record.epidemic_longitude,
            latitude: record.epidemic_latitude
        };
        console.log(markerPosition);
        console.log(record);
        return(
            <div style={{width: '100%', height: '500px'}}>
                <Map
                    amapkey={'b3939bcb2764061668d52be2cfaf09ce'}
                    plugins={plugins}
                    center={{longitude: 113.509422, latitude: 34.810871}}
                    zoom={12}

                >
                    <Marker
                        position={markerPosition}
                        events={this.markerEvents}
                    />
                    <InfoWindow
                        position={markerPosition}
                        // anchor='top-left'
                        visible={this.state.visible}
                        // isCustom={true}
                        size={this.state.size}
                        events={this.windowEvents}
                        // isCustom={true} //使用自定义窗体
                        offset={this.state.offset}
                    >
                        <div className='info'>
                            <div className='title'>
                                <span style={{fontSize: 20,fontWeight:'bold', marginRight: 5}}>{`${record.epidemic_name}`}</span>
                                <Tag color='purple' style={{fontSize: 14}}>
                                    目前预计等待人数：{record.epidemic_totalPeople}人
                                </Tag>
                            </div><br/>
                            <PhotoProvider>
                                <PhotoView
                                    src={record.epidemic_picture}
                                >
                                    <img
                                        src={record.epidemic_picture}
                                        style={{ objectFit: 'cover' }}
                                        style={{width: 150, height:150, border: "3px solid #F0F2F5"}}
                                        alt="picture" />
                                </PhotoView>
                            </PhotoProvider>
                            {/*<img  src={record.epidemic_picture}/>*/}
                            <div>
                                <span style={{fontWeight:'bold', marginRight:5}}>检测点状态：</span>
                                <Tag color={color} style={{fontSize: 14}}>
                                    {text}
                                </Tag>
                            </div><br/>
                            <span style={{fontWeight: 'bold'}}>开始时间：</span>{formateDate(record.epidemic_startTime)}
                            <br/>
                            <span style={{fontWeight: 'bold'}}>结束时间：</span>{formateDate(record.epidemic_endTime)}
                            <br/>
                            <span style={{marginRight: 5, fontWeight: 'bold'}}>注意事项：</span>{record.epidemic_illustrate}
                            <br/>
                        </div>
                    </InfoWindow>
                </Map>
            </div>
        )
    }

}