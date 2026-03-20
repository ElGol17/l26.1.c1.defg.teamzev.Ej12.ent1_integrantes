export default class Cl_mEmpresa {
    _cantHombres;
    _cantMujeres;
    constructor() {
        this._cantHombres = 0;
        this._cantMujeres = 0;
    }
    procesarEmpleado(emp) {
        if (emp.sexo === "M") {
            this._cantHombres++;
        }
        else {
            if (emp.sexo === "F") {
                this._cantMujeres++;
            }
        }
    }
    get cantHombres() {
        return this._cantHombres;
    }
    prctMujeres() {
        const total = this._cantHombres + this._cantMujeres;
        if (total === 0) {
            return 0;
        }
        else {
            return this._cantMujeres * 100 / total;
        }
    }
}
//# sourceMappingURL=Cl_mEmpresa.js.map