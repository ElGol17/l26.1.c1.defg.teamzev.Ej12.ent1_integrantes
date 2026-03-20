import Cl_mEmpleado from "./Cl_mEmpleado.js";

export default class Cl_mEmpresa{
    private _cantHombres: number;
    private _cantMujeres: number;

    constructor() {
        this._cantHombres = 0;
        this._cantMujeres = 0;
    }
    procesarEmpleado(emp: Cl_mEmpleado): void{
        if(emp.sexo === "M"){
            this._cantHombres++;
        }
        else{
            if(emp.sexo === "F"){
                this._cantMujeres++;
            }
        }
    }
    get cantHombres(): number{
        return this._cantHombres;
    }
    prctMujeres(): number{
        const total = this._cantHombres + this._cantMujeres;
        if (total === 0) {
            return 0;
        }
        else{
            return this._cantMujeres * 100 / total;
        }
    }
}
