import React, { Component } from "react";
import axios from "axios";
import Global from "../../Global";

export default class DetallesDoctor extends Component {
    state = {
        doctor: null,
    };

    detalleDoctor = () => {
        let request = "api/doctores/" + this.props.iddoctor;
        axios.get(Global.urlDoctores + request).then(response => {
            this.setState({
                doctor: response.data,
            });
        });
    };

    componentDidMount = () => {
        this.detalleDoctor();
    };

    componentDidUpdate = oldProps => {
        if (oldProps.iddoctor !== this.props.iddoctor) {
            this.detalleDoctor();
        }
    };

    render() {
        return (
            <div>
                <h1>Doctor</h1>
                {this.state.doctor && (
                    <div>
                        <h3>Apellido: {this.state.doctor.apellido}</h3>
                        <h3>Especialidad: {this.state.doctor.especialidad}</h3>
                        <h3>Salario: {this.state.doctor.salario}</h3>
                    </div>
                )}
            </div>
        );
    }
}
