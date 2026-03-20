export default class Cl_vEmpresa {
    btAgregarEmpleado;
    lblCantidadHombres;
    lblPrctMujeres;
    constructor() {
        this.btAgregarEmpleado = document.getElementById("body_btAgregarEmpleado");
        this.lblCantidadHombres = document.getElementById("body_lblCantidadHombres");
        this.lblPrctMujeres = document.getElementById("body_lblPrctMujeres");
    }
    reportar({ empresa }) {
        this.lblCantidadHombres.innerHTML = `${empresa.cantHombres}`;
        this.lblPrctMujeres.innerHTML = `${Math.floor(empresa.prctMujeres() * 100) / 100}`;
    }
}
//# sourceMappingURL=Cl_vEmpresa.js.map