import mysql from "mysql2/promise"
import type { ResultSetHeader } from "mysql2/promise";
import config from "../../app/config.ts"

export interface IAnimal{
    id:number,
    nev:string,
    leiras:string,
    ar:number,
    raktaron:boolean,
    kep:string
}

export class Animal  implements IAnimal {
    private _id:number;
    private _nev:string;
    private _leiras:string;
    private _ar:number;
    private _raktaron:boolean;
    private _kep:string

    constructor(data : Partial<IAnimal> = {}){
        this._id = data.id ?? 0;
        this._nev = data.nev ?? '';
        this._leiras = data.leiras ?? '';
        this._ar = Math.max(0,data.ar ?? 0);
        this._raktaron = data.raktaron ?? true;
        this._kep = data.kep ?? '';
    }

    get id() : number {return this._id}
    set id(value :number) {this._id = value}

    get nev() : string {return this._nev}
    set nev(value :string) {this._nev = value}

    get leiras() : string {return this._leiras}
    set leiras(value :string) {this._leiras = value}

    get ar() : number {return this._ar}
    set ar(value :number) {this._ar = value}

    get raktaron() : boolean {return this._raktaron}
    set raktaron(value :boolean) {this._raktaron = value}

    get kep() : string {return this._kep}
    set kep(value :string) {this._kep = value}

    public toJSON(): IAnimal {
        return {
            id:this._id,
            nev:this._nev,
            leiras:this._leiras,
            ar:this._ar,
            raktaron:this._raktaron,
            kep:this._kep
        }
    }

}

export class AnimalManager {
    public async allAnimals() : Promise<IAnimal[]> {
        try {
            const conn = await mysql.createConnection(config)
            const [rows] = await conn.execute("SELECT * FROM animals")
            await conn.end()
            return rows as IAnimal[]
        }
        catch(error){
            console.error("Hiba a termékek lekérésekor:",error)
            return []
        }
    }
}