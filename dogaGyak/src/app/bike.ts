import data from "./kerekpar.ts"

interface IBIke {
    id:number;
    nev:string;
    leiras:string;
    ar:number;
    raktaron:number;
    kep:string;
}

class Bike {
    private _id:number;
    private _nev:string;
    private _leiras:string;
    private _ar:number;
    private _raktaron:number;
    private _kep:string;

    constructor(data:Partial<IBIke> = {}){
        this._id = data.id ?? 0;
        this._nev = data.nev ?? '';
        this._leiras = data.leiras ?? '';
        this._ar = Math.max(0, data.ar ?? 0);
        this._raktaron = Math.max(0, data.raktaron ?? 0)
        this._kep = data.kep ?? ""

    }

    get id():number {return this._id}

    get nev():string {return this._nev}
    set nev(value: string) {this._nev = value}

    get leiras():string {return this._leiras}
    set leiras(value: string) {this._leiras = value}
    
    get ar():number {return this._ar}
    set ar(value: number) {
        if(value < 0) throw new Error("Az ár nem lehet negatív")
        this._ar = value
    }
    
    get raktaron():number {return this._raktaron}
    set raktaron(value: number) {
        if(value < 0) throw new Error("Az ár nem lehet negatív")
        this._raktaron = value
    }

    get kep():string {return this._kep}
    set kep(value: string) {this._kep = value}

    public toJSON(){
        return {
            id:this._id,
            nev:this._nev,
            leiras: this._leiras,
            ar:this._ar,
            raktaron:this._raktaron,
            kep:this._kep
            
        }
    }
}