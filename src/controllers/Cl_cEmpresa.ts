/**
 * EMPLEADOS EMPRESA
 * Una empresa conoce de sus empleados los siguientes datos: nombre, sexo ((M)asculino o (F)emenino).
 * Se desea que realice un algoritmo que permite determinar e imprimir:
 * Cantidad de hombres que trabajan en la empresa y porcentaje de mujeres que trabajan en la empresa.
 * 
 * Se dispone de los siguientes datos de varios empleados: (nombre, sexo)
 * (Mary, ‘F’), (José, ‘M’), (Carlos, ‘M’), (Pedro, ‘M’)
*/

import Cl_mEmpresa from "../models/Cl_mEmpresa.js";
import Cl_vEmpresa from "../views/Cl_vEmpresa.js";
import Cl_cEmpleado from "./Cl_cEmpleado.js";

export default class Cl_cEmpresa{
    private mEmpresa: Cl_mEmpresa = new Cl_mEmpresa();
    private vEmpresa: Cl_vEmpresa = new Cl_vEmpresa();
    constructor() {
        this.vEmpresa.btAgregarEmpleado.onclick = () => this.procesarEmpleado();
    }
    procesarEmpleado(): void {
        new Cl_cEmpleado({
            callback: (empleado) => {
                if (empleado) {
                    this.mEmpresa.procesarEmpleado(empleado);
                    this.vEmpresa.reportar({ empresa: this.mEmpresa});
                }
            }
        });
    }
}