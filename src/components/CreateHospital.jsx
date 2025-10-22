import React, { Component } from "react";
import axios from "axios";
import Global from "../Global";
import { Navigate } from "react-router-dom";

export default class CreateHospital extends Component {
    cajaId = React.createRef();
    cajaNombre = React.createRef();
    cajaDireccion = React.createRef();
    cajaTelefono = React.createRef();
    cajaCamas = React.createRef();

    state = {
        //VARIABLE PARA SABER SI INSERTE
        status: false,
    };

    insertHospital = event => {
        event.preventDefault();
        let request = "webresources/hospitales/post";
        //DEBEMOS RESPETAR LOS TIPOS DE DATOS
        let id = parseInt(this.cajaId.current.value);
        let camas = parseInt(this.cajaCamas.current.value);
        //EL OBJETO JSON DE REACT DEBE RESPETAR MAYUSCULAS/MINUSCULAS
        //Y EL NOMBRE DE LAS PROPIEDADES
        let hospital = {
            idhospital: id,
            nombre: this.cajaNombre.current.value,
            direccion: this.cajaDireccion.current.value,
            telefono: this.cajaTelefono.current.value,
            camas: camas,
        };
        axios.post(Global.urlHospitales + request, hospital).then(response => {
            this.setState({
                status: true,
            });
        });
    };

    render() {
        return (
            <div>
                {this.state.status === true && <Navigate to="/hospitales" />}
                <h1>Crear Hospital</h1>
                <form onSubmit={this.insertHospital}>
                    <label className="form-label">ID: </label>
                    <input className="form-control" ref={this.cajaId} />
                    <br />
                    <label className="form-label">Nombre: </label>
                    <input className="form-control" ref={this.cajaNombre} />
                    <br />
                    <label className="form-label">Direccion: </label>
                    <input className="form-control" ref={this.cajaDireccion} />
                    <br />
                    <label className="form-label">Telefono: </label>
                    <input className="form-control" ref={this.cajaTelefono} />
                    <br />
                    <label className="form-label">Camas: </label>
                    <input className="form-control" ref={this.cajaCamas} />
                    <br />
                    <button>Insertar</button>
                </form>
            </div>
        );
    }
}
