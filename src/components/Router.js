import React, { Component } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import MenuHospitales from "./MenuHospitales";
import Doctores from "./Doctores";
import { useParams } from "react-router-dom";
import CreateHospital from "./CreateHospital";
import Hospitales from "./Hospitales";

export default class Router extends Component {
    render() {
        //PARA COGER LOS PROPS DE DOCTORES
        function DoctoresElement() {
            let { idhospital } = useParams();
            return <Doctores idhospital={idhospital} />;
        }

        return (
            <BrowserRouter>
                <MenuHospitales />
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/create" element={<CreateHospital />} />
                    <Route path="/doctores/:idhospital" element={<DoctoresElement />} />
                    <Route path="/hospitales" element={<Hospitales />} />
                </Routes>
            </BrowserRouter>
        );
    }
}
