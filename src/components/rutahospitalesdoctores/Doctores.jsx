import React, { Component } from "react";
import axios from "axios";
import Global from "../../Global";
import "bootstrap/dist/css/bootstrap.min.css";
import DetallesDoctor from "./DetallesDoctor";

export default class Doctores extends Component {
    state = {
        doctores: [],
        iddoctor: -1,
    };

    cargarDoctores = () => {
        let request = "api/doctores/doctoreshospital/" + this.props.idhospital;
        console.log(Global.urlDoctores + request);
        axios.get(Global.urlDoctores + request).then(response => {
            this.setState({
                doctores: response.data,
            });
        });
    };

    componentDidMount = () => {
        this.cargarDoctores();
    };

    componentDidUpdate = oldProps => {
        if (oldProps.idhospital !== this.props.idhospital) {
            this.cargarDoctores();
            //SI ACTUALIZA LA PAGINA SE VUELVE A -1 PARA Q SE BORRE
            this.setState({
                iddoctor: -1,
            });
        }
    };

    render() {
        return (
            <div>
                <h1 style={{ textAlign: "center" }}>Doctores {this.props.idhospital}</h1>
                {this.state.doctores.length !== 0 && (
                    <table style={{ textAlign: "center", margin: "auto", width: "40%", border: "2px solid black" }}>
                        <thead style={{ border: "2px solid black" }}>
                            <tr>
                                <th>Apellido</th>
                                <th>Especalidad</th>
                                <th>Salario</th>
                            </tr>
                        </thead>
                        <tbody>
                            {this.state.doctores.map((doctor, index) => {
                                return (
                                    <tr key={index} style={{ border: "1px solid black" }}>
                                        <td>{doctor.apellido}</td>
                                        <td>{doctor.especialidad}</td>
                                        <td>{doctor.salario}</td>
                                        <td>
                                            <button
                                                className="btn btn-info"
                                                onClick={() => {
                                                    this.setState({
                                                        iddoctor: doctor.idDoctor,
                                                    });
                                                }}>
                                                Detalles
                                            </button>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
                {this.state.iddoctor !== -1 && <DetallesDoctor iddoctor={this.state.iddoctor} />}
            </div>
        );
    }
}
