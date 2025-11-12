import React,{Component} from "react";
import {Card, message, Tag} from "antd";
import {InfoWindow, Map, Marker, Markers, Polygon} from "react-amap";
import {reqGetEpidemicDetect} from "../../../api";
import {bound} from "../../../constants/bounds";
import {formateDate} from "../../../utils/dateUtils";
import './index.less'
import {PhotoProvider, PhotoView} from "react-photo-view";
/*

 */

export default class EpidemicMap extends Component{
    state = {
        epidemics:[],
        markers:[],
        plugins:[
            'ToolBar',
        ],
        info:{},
        visible: false,
        offset: [10, -26],
        size: {
            width: 450,
            height: 240,
        },
        epidemic_longitude: "", //经度
        epidemic_latitude:  "",  //纬度
    };

    getEpidemicDetect = async () => {
        this.setState({loading: true});
        const request = await reqGetEpidemicDetect();
        const {meta} = request;
        if (meta.state === 200) {
            const epidemics = request.data;
            const markers = epidemics.map((item, index) => {
                const {check_id} = item;
                const position = {
                    longitude: item.epidemic_longitude,
                    latitude: item.epidemic_latitude
                };
                let nowTime = Date.now();
                // const {check_id} = item;
                // console.log(item);
                // const status = check_id.check_status;
                let stauts;
                if (item.epidemic_endTime > nowTime && item.epidemic_startTime < nowTime) {
                    // text = "检测正在进行";
                    // color = "green"
                    stauts = 1;
                } else if (item.epidemic_endTime < nowTime) {
                    // text = "检测已结束";
                    // color = "red"
                    stauts = 0;
                }
                // } else if (item.epidemic_startTime < nowTime){
                //     text = "检测未开始";
                //     color = "blue"
                // }
                return {
                    position,
                    // 这个属性就可以用来确定点击的是哪个坐标点
                    myIndex: index,
                    // checkStatus: check_id.check_status,
                    checkStatus: stauts,
                    info: item
                }
            });
            this.setState({
                epidemics,
                markers,
                loading: false
            })
        } else {
            message.error(meta.msg);
        }
    };

    toggleVisible(info) {
        let text;
        let color;
        if (info !== {}) {
            let nowTime = Date.now();
            // const {check_id} = item;
            // console.log(item);
            // const status = check_id.check_status;
            // let text;
            // let color;
            if (info.epidemic_endTime > nowTime && info.epidemic_startTime < nowTime) {
                text = "检测正在进行";
                color = "green"
            } else if (info.epidemic_endTime < nowTime) {
                text = "检测已结束";
                color = "red"
            } else if (info.epidemic_startTime < nowTime){
                text = "检测未开始";
                color = "blue"
            }
            // const {check_id} = info;
            // const status = check_id.check_status;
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
        }
        this.text = text;
        this.color = color;
        console.log("toggleVisible:" + text);
        console.log(info);
        this.setState({
            visible: !this.state.visible,
            info,
            epidemic_longitude: info.epidemic_longitude, //经度
            epidemic_latitude:  info.epidemic_latitude,  //纬度
        })
    }

    componentDidMount() {
        this.getEpidemicDetect();
    }

    render() {
        const {epidemics, plugins, markers, info} = this.state;
        console.log(epidemics);

        this.windowEvents = {
            created: (iw) => {console.log(iw)},
            open: () => {console.log('InfoWindow opened')},
            close: () => {console.log('InfoWindow closed')},
            change: () => {console.log('InfoWindow prop changed')},
        };
        this.markerEvents = {
            click: (e, marker) => {
                // console.log('marker clicked!')
                // this.toggleVisible();
                const extData = marker.getExtData();
                const index = extData.myIndex;
                const status = extData.checkStatus;
                const info = extData.info;
                // alert(`点击的是第${index}号坐标点,status:${status}`);
                this.toggleVisible(info)
            }
        };
        const markerStyle = {
            background: `url('https://wozhenhaokan.xyz:666/upload/image-1652377024788.png')`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            width: '40px',
            height: '50px',
            textAlign: 'center',
            lineHeight: '40px'
        };
        const markerStyle2 = {
            background: `url('https://wozhenhaokan.xyz:666/upload/image-1652377050227.png')`,
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            width: '40px',
            height: '50px',
            textAlign: 'center',
            lineHeight: '40px'
        };
        this.renderMarkerFn = (extData) => (
            <div style={extData.checkStatus === 0 ? markerStyle : markerStyle2}>
                {/*{extData.myIndex}*/}
            </div>
        );
        const title = (
            <div>
                核酸检测点地图
            </div>
        );
        return(
            <Card title={title}>
                <div id="container" className="map" style={{width:"100%", height: '550px' }}>
                    <Map
                        amapkey={'b3939bcb2764061668d52be2cfaf09ce'}
                        plugins={plugins}
                        center={{longitude: 113.509422, latitude: 34.810871}}
                        zoom={9}
                    >
                        <Polygon
                            path={bound}
                            style={{
                                strokeWeight: 2,
                                fillOpacity: 0.5,
                                fillColor: '#CCF3FF',
                                strokeColor: 'red'
                            }}
                        />
                        <Markers
                            markers={markers}
                            render={this.renderMarkerFn}
                            events={this.markerEvents}
                        />
                        <InfoWindow
                            position={{
                                longitude: this.state.epidemic_longitude,
                                latitude: this.state.epidemic_latitude
                            }}
                            visible={this.state.visible}
                            size={this.state.size}
                            events={this.windowEvents}
                            // isCustom={true} //使用自定义窗体
                            offset={this.state.offset}
                        >
                            <div className='info'>
                                {/*<div>测试</div>*/}
                                <div className='title'>
                                    <span style={{fontSize: 20,fontWeight:'bold', marginRight: 5}}>{`${info.epidemic_name}`}</span>
                                    <Tag color='purple' style={{fontSize: 14}}>
                                        目前预计等待人数：{info.epidemic_totalPeople}人
                                    </Tag>
                                </div><br/>
                                <PhotoProvider>
                                    <PhotoView
                                        src={info.epidemic_picture}
                                    >
                                        <img
                                            src={info.epidemic_picture}
                                            style={{ objectFit: 'cover' }}
                                            style={{width: 150, height:150, border: "3px solid #F0F2F5"}}
                                            alt="picture" />
                                    </PhotoView>
                                </PhotoProvider>
                                {/*<img  src={info.epidemic_picture}/>*/}
                                <div>
                                    <span style={{fontWeight:'bold', marginRight:5}}>检测状态：</span>
                                    <Tag color={this.color} style={{fontSize: 14}}>
                                        {this.text}
                                    </Tag>
                                </div><br/>
                                <span style={{fontWeight: 'bold'}}>开始时间：</span>{formateDate(info.epidemic_startTime)}
                                <br/>
                                <span style={{fontWeight: 'bold'}}>结束时间：</span>{formateDate(info.epidemic_endTime)}
                                <br/>
                                <span style={{marginRight: 5, fontWeight: 'bold'}}>注意事项：</span>{info.epidemic_illustrate}
                                <br/>
                            </div>
                        </InfoWindow>
                    </Map>
                </div>
            </Card>
        )
    }
}