import React, { Component } from "react";
import axios from "axios";
import Global from "../../Global";

export default class CreateHospital extends Component {
    cajaId = React.createRef();
    cajaNombre = React.createRef();
    cajaDireccion = React.createRef();
    cajaTelefono = React.createRef();
    cajaCamas = React.createRef();

    state = {
        mensaje: "",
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
                mensaje: "Hospital insertado: " + hospital.nombre,
            });
        });
    };

    render() {
        return (
            <div>
                <h1>Crear Hospital</h1>
                <h3>{this.state.mensaje}</h3>
                <form onSubmit={this.insertHospital}>
                    <label className="form-label">ID: </label>
                    <input className="form-control" ref={this.cajaId} />
                    <br />
                    <label className="form-label">Nombre: </label>
                    <input  className="form-control"ref={this.cajaNombre} />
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
