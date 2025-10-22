import React, { Component } from "react";
import { NavLink } from "react-router-dom";
import axios from "axios";
import Global from "../Global";

export default class MenuHospitales extends Component {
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

    componentDidUpdate = oldProps => {
        if (oldProps.idhospital !== this.props.idhospital) {
            this.cargarHospitales();
        }
    };

    render() {
        return (
            <div>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <p className="navbar-brand">Menu</p>
                        <button
                            className="navbar-toggler"
                            type="button"
                            data-bs-toggle="collapse"
                            data-bs-target="#navbarNavDropdown"
                            aria-controls="navbarNavDropdown"
                            aria-expanded="false"
                            aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarNavDropdown">
                            <ul className="navbar-nav">
                                <li className="nav-item">
                                    <NavLink className="nav-link active" aria-current="page" to="/">
                                        Home
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link active" aria-current="page" to="/create">
                                        Crear
                                    </NavLink>
                                </li>
                                <li className="nav-item">
                                    <NavLink className="nav-link active" aria-current="page" to="/hospitales">
                                        Hospitales
                                    </NavLink>
                                </li>
                                <li className="nav-item dropdown">
                                    <p className="nav-link dropdown-toggle" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                        Hospitales
                                    </p>
                                    <ul className="dropdown-menu">
                                        {this.state.hospitales.map((hospital, index) => {
                                            return (
                                                <li key={index}>
                                                    <NavLink className="dropdown-item" to={"/doctores/" + hospital.idhospital}>
                                                        {hospital.nombre}
                                                    </NavLink>
                                                </li>
                                            );
                                        })}
                                    </ul>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </div>
        );
    }
}
