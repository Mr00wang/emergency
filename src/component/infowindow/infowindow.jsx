import React,{Component} from "react";
import {InfoWindow, Map} from "react-amap";
import PropTypes from "prop-types";

/*

 */

export default class MyInfoWindow extends Component{
    static propTypes = {
        record: PropTypes.object.isRequired,
    };
    state = {
        plugins:[
            'ToolBar'
        ],
        value: 1,
        visible: true,
        offset: [-10, -5],
        size: {
            width: 200,
            height: 140,
        },
    };
    render() {
        const {record} = this.props;
        const markerPosition = {
            longitude: record.help_longitude,
            latitude: record.help_latitude
        };
        this.windowEvents = {
            created: (iw) => {console.log(iw)},
            open: () => {console.log('InfoWindow opened')},
            close: () => {console.log('InfoWindow closed')},
            change: () => {console.log('InfoWindow prop changed')},
        }
        const html = `<div><span>求助者姓名：${record.help_name}</span><br/>`+
            `<span>求助者电话：${record.help_phone}</span><br/>`+
            `<span>求助者地址：${record.help_address}</span><br/>`+
            `</div>`;
        return(
            <Map
                amapkey={'b3939bcb2764061668d52be2cfaf09ce'}
                center={{longitude: 113.509422, latitude: 34.810871}}
                zoom={12}
            >
                <InfoWindow
                    position={markerPosition}
                    anchor='top-left'
                    visible={this.state.visible}
                    isCustom={false}
                    content={html}
                    size={this.state.size}
                    events={this.windowEvents}
                />
            </Map>

        )
    }

};