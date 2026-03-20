export default class Cl_mEmpleado {
    _nombre = "";
    _sexo = "";
    constructor({ nombre, sexo }) {
        this._nombre = nombre;
        this._sexo = sexo;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get sexo() {
        return this._sexo;
    }
    set sexo(sexo) {
        this._sexo = sexo;
    }
}
//# sourceMappingURL=Cl_mEmpleado.js.map