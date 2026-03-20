import Cl_mEmpresa from "../models/Cl_mEmpresa";

export default class Cl_vEmpresa{
    btAgregarEmpleado: HTMLButtonElement;
    lblCantidadHombres: HTMLLabelElement;
    lblPrctMujeres: HTMLLabelElement;
    constructor(){
        this.btAgregarEmpleado = document.getElementById("body_btAgregarEmpleado") as HTMLButtonElement;
        this.lblCantidadHombres = document.getElementById("body_lblCantidadHombres") as HTMLLabelElement;
        this.lblPrctMujeres = document.getElementById("body_lblPrctMujeres") as HTMLLabelElement;
    }
    reportar({empresa}: { empresa: Cl_mEmpresa }): void{
        this.lblCantidadHombres!.innerHTML = `${empresa.cantHombres}`;
        this.lblPrctMujeres!.innerHTML = `${Math.floor(empresa.prctMujeres()*100)/100}`;
    }
}
