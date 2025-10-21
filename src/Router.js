import React, { Component } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./components/rutahospitalesdoctores/Home";
import MenuHospitales from "./components/rutahospitalesdoctores/MenuHospitales";
import Doctores from "./components/rutahospitalesdoctores/Doctores";
import { useParams } from "react-router-dom";
import CreateHospital from "./components/rutahospitalesdoctores/CreateHospital";

export default class Router extends Component {
    render() {
        //PARA COGER LOS PROPS DE DOCTORES
        function DoctoresElement(){
            let {idhospital} = useParams()
            return <Doctores idhospital={idhospital}/>
        }

        return (
            <BrowserRouter>
                <MenuHospitales/>
                <Routes>
                    <Route path="/" element={<Home/>}/>
                    <Route path="/hospitales" element={<CreateHospital/>}/>
                    <Route path="/doctores/:idhospital" element={<DoctoresElement/>}/>
                </Routes>
            </BrowserRouter>
        );
    }
}
