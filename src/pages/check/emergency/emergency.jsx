import React,{Component} from "react";
import {Redirect, Route, Switch} from "react-router-dom";
import EmergencyHome from "./emergencyHome";
import EmergencyDetail from "./emergencydetail";

/*

 */

export default class Emergency extends Component{
    render() {
        return(
            <Switch>
                <Route path="/check/emergency" component={EmergencyHome} exact/>
                <Route path="/check/emergency/detail" component={EmergencyDetail}/>
                <Redirect to="/check/emergency"/>
            </Switch>
        )
    }

}