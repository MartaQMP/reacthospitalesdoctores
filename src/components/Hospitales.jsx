import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";

export default class Hospitales extends Component {
    state = {
        hospitales: [],
    };

    cargarHospitales = () => {
        let request = "webresources/hospitales";
        axios.get(Global.urlHospitales + request).then(response => {
            this.setState({
                hospitales: response.data,
            });
        });
    };

    componentDidMount = () => {
        this.cargarHospitales();
    };
    render() {
        return (
            <div>
                <h1>Hospitales</h1>
                <table style={{ margin: "auto", width: "50%", border: "2px solid black" }}>
                    <thead style={{ border: "2px solid black" }}>
                        <tr>
                            <th>Id</th>
                            <th>Nombre</th>
                            <th>Direccion</th>
                            <th>Telefono</th>
                            <th>Camas</th>
                        </tr>
                    </thead>
                    <tbody>
                        {this.state.hospitales.map((hospital, index) => {
                            return (
                                <tr style={{ border: "1px solid black" }} key={index}>
                                    <td>{hospital.idhospital}</td>
                                    <td>{hospital.nombre}</td>
                                    <td>{hospital.direccion}</td>
                                    <td>{hospital.telefono}</td>
                                    <td>{hospital.camas}</td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        );
    }
}
