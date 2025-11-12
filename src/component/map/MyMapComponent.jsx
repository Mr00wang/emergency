import React,{Component} from "react";
import {InfoWindow, Map, Marker} from "react-amap";
import PropTypes from 'prop-types'
import MyInfoWindow from "../infowindow/infowindow";
import {List, Tag} from "antd";
import './index.less'
import {formateDate} from "../../utils/dateUtils";
import {PhotoProvider, PhotoView} from "react-photo-view";

/*

 */

export default class MyMapComponent extends Component{
    state = {
        plugins:[
            'ToolBar'
        ],
        value: 1,
        visible: true,
        offset: [0, -32],
        size: {
            width: 450,
            height: 220,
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
        const {check_id} = record;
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
            longitude: record.help_longitude,
            latitude: record.help_latitude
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
                            <div className='title'>{record.help_name}({record.help_phone})</div><br/>
                            <PhotoProvider>
                                <PhotoView
                                    src={record.help_picture}
                                >
                                    <img
                                        src={record.help_picture}
                                        style={{ objectFit: 'cover' }}
                                        style={{width: 150, height:150, border: "3px solid #F0F2F5"}}
                                        alt="picture" />
                                </PhotoView>
                            </PhotoProvider>
                            {/*<img  src={record.help_picture}/>*/}
                            <div>
                                <Tag color='cyan'  style={{fontSize: 14}}>
                                    {record.help_type}
                                </Tag>
                                <Tag color='purple' style={{fontSize: 14}}>
                                    紧急度：{record.help_emergency}
                                </Tag>
                                <Tag color={color} style={{fontSize: 14}}>
                                    {text}
                                </Tag>
                            </div><br/>
                                <span style={{fontWeight: 'bold'}}>求助内容：</span>{record.help_context}<br/>
                                <span style={{fontWeight: 'bold'}}>求助时间：</span>{formateDate(record.help_time)}<br/>
                        </div>
                    </InfoWindow>
                    {/*<MyInfoWindow record={record}/>*/}
                </Map>
            </div>
        )
    }

}