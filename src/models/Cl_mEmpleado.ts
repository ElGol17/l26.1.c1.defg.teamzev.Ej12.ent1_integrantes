export default class Cl_mEmpleado{
    private _nombre: string = "";
    private _sexo: string = "";
    constructor({nombre, sexo}: {nombre: string, sexo: "M" | "F"}){
        this._nombre = nombre;
        this._sexo = sexo;
    }
    get nombre(): string{
        return this._nombre;
    }
    set nombre(nombre: string){
        this._nombre = nombre;
    }
    get sexo(): string{
        return this._sexo;
    }
    set sexo(sexo: string){
        this._sexo = sexo;
    }
}