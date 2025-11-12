import React,{Component} from "react";
import {Card, message, Tag} from "antd";
import {InfoWindow, Map, Marker, Markers, Polygon} from "react-amap";
import {reqGetHelpInformation} from "../../../api";
import {bound} from "../../../constants/bounds";
import {formateDate} from "../../../utils/dateUtils";
import './index.less'
import {PhotoProvider, PhotoView} from "react-photo-view";
/*

 */

export default class Help extends Component{
    state = {
        helps:[],
        markers:[],
        plugins:[
            'ToolBar',
            'Scale'
        ],
        info:{},
        visible: false,
        offset: [10, -26],
        size: {
            width: 450,
            height: 240,
        },
        help_longitude: "", //经度
        help_latitude:  "",  //纬度
    };

    getHelp = async () => {
        this.setState({loading: true});
        const request = await reqGetHelpInformation();
        const {meta} = request;
        if (meta.state === 200) {
            const helps = request.data;
            const markers = helps.map((item, index) => {
                // const {check_id} = item;
                const position = {
                    longitude: item.help_longitude,
                    latitude: item.help_latitude
                };
                return {
                    position,
                    // 这个属性就可以用来确定点击的是哪个坐标点
                    myIndex: index,
                    helpState: item.help_state,
                    info: item
                }
            });
            this.setState({
                helps,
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
            const {check_id} = info;
            const status = check_id.check_status;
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
        }
        this.text = text;
        this.color = color;
        console.log("toggleVisible:" + text);
        console.log(info);
        this.setState({
            visible: !this.state.visible,
            info,
            help_longitude: info.help_longitude, //经度
            help_latitude:  info.help_latitude,  //纬度
        })
    }

    componentDidMount() {
        this.getHelp();
    }

    render() {
        const {helps, plugins, markers, info} = this.state;
        // console.log(helps);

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
            <div style={extData.helpState === "未解决" ? markerStyle : markerStyle2}>
                {/*{extData.myIndex}*/}
            </div>
        );
        const title = (
            <div>
                求助信息全局地图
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
                                longitude: this.state.help_longitude,
                                latitude: this.state.help_latitude
                            }}
                            visible={this.state.visible}
                            size={this.state.size}
                            events={this.windowEvents}
                            // isCustom={true} //使用自定义窗体
                            offset={this.state.offset}
                        >
                            <div className='info'>
                                <div className='title'>{info.help_name}({info.help_phone})</div><br/>
                                {/*<img  src={info.help_picture}/>*/}
                                <PhotoProvider>
                                    <PhotoView
                                        src={info.help_picture}
                                    >
                                        <img
                                            src={info.help_picture}
                                            style={{ objectFit: 'cover' }}
                                            style={{width: 150, height:150, border: "3px solid #F0F2F5"}}
                                            alt="picture" />
                                    </PhotoView>
                                </PhotoProvider>
                                <div>
                                    <Tag color='cyan'  style={{fontSize: 14}}>
                                        {info.help_type}
                                    </Tag>
                                    <Tag color='purple' style={{fontSize: 14}}>
                                        紧急度：{info.help_emergency}
                                    </Tag>
                                    <Tag color={this.color} style={{fontSize: 14}}>
                                        {info.help_state}
                                    </Tag>
                                </div><br/>
                                <span style={{fontWeight: 'bold'}}>求助内容：</span>{info.help_context}<br/>
                                <span style={{fontWeight: 'bold'}}>求助时间：</span>{formateDate(info.help_time)}<br/>
                            </div>
                        </InfoWindow>
                    </Map>
                </div>
            </Card>
        )
    }
}