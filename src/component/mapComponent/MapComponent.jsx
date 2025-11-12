import React, { Component } from 'react';
import AMapLoader from '@amap/amap-jsapi-loader';
import './MapComponent.less'

class  MapComponent extends Component{
    constructor(){
        super();
        this.map ={};
    }
    // 2.dom渲染成功后进行map对象的创建
    componentDidMount(){
        AMapLoader.load({
            key:"b3939bcb2764061668d52be2cfaf09ce", // 申请好的Web端开发者Key，首次调用 load 时必填
            version:"2.0",              // 指定要加载的 JSAPI 的版本，缺省时默认为 1.4.15
            plugins:[
                'AMap.ToolBar',
                'AMap.Scale',
                'AMap.DistrictSearch',
                'AMap.Polygon'
            ],               // 需要使用的的插件列表，如比例尺'AMap.Scale'等
        }).then((AMap)=>{
            this.map = new AMap.Map("container",{ //设置地图容器id
                viewMode:"3D",         //是否为3D地图模式
                zoom:5,                //初始化地图级别
                center:[113.509422,34.810871], //初始化地图中心点位置
            });
            let district = new AMap.DistrictSearch({
                // 返回行政区边界坐标等具体信息
                extensions: 'all',
                // 设置查询行政区级别为 区
                level: 'district'
            });

            district.search("郑州市", function(status, result) {
                // 获取朝阳区的边界信息
                const bounds = result.districtList[0].boundaries;
                let polygons = [];
                console.log(result);
                console.log(bounds);
                if (bounds) {
                    console.log(bounds);
                    for (let i = 0, l = bounds.length; i < l; i++) {
                        //生成行政区划polygon
                        let polygon = new AMap.Polygon({
                            map: this.map,
                            strokeWeight: 1,
                            path: bounds[i],
                            fillOpacity: 0.7,
                            fillColor: '#CCF3FF',
                            strokeColor: '#CC66CC'
                        });
                        polygons.push(polygon)
                    }
                    // 地图自适应
                    this.map.setFitView()
                }
            });
        }).catch(e=>{
            console.log(e);
        })
    }
    render(){
        // 1.初始化创建地图容器,div标签作为地图容器，同时为该div指定id属性；
        return (
            <div id="container" className="map" style={{width:"100%", height: '410px' }} >
            </div>
        );
    }
}
//导出地图组建类
export default MapComponent;