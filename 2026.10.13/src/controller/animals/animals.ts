export interface IAnimal {
    id: number;
    nev: string;
    leiras: string;
    ar: number;
    raktaroon: number;
    kep: string;
}

export class Animal implements IAnimal {
    private _id: number;
    private _nev: string;
    private _leiras: string;
    private _ar: number;
    private _raktaroon: number;
    private _kep: string;   
    
    constructor(data : Partial<IAnimal> = {}) {
        this._id = data.id ?? 0;
        this._nev = data.nev ?? "";
        this._leiras = data.leiras ?? "";
        this._ar = data.ar ?? 0;
        this._raktaroon = data.raktaroon ?? 0;
        this._kep = data.kep ?? "";
    }

    get id(): number {return this._id;}
    set id(value: number) {this._id = value;}

    get nev(): string {return this._nev;}
    set nev(value: string) {this._nev = value;}

    get leiras(): string {return this._leiras;}
    set leiras(value: string) {this._leiras = value;}

    get ar(): number {return this._ar;}
    set ar(value: number) {this._ar = value;}

    get raktaroon(): number {return this._raktaroon;}
    set raktaroon(value: number) {this._raktaroon = value;}

    get kep(): string {return this._kep;}
    set kep(value: string) {this._kep = value;}

    public toJSON(): IAnimal {
        return {
            id: this._id,
            nev: this._nev,
            leiras: this._leiras,
            ar: this._ar,
            raktaroon: this._raktaroon,
            kep: this._kep
        };
    }
}

export class AnimalManager{

    private _animals: Animal[] = [];

    constructor(animals: Partial<IAnimal>[] = []) {
        this._animals = animals.map(data => new Animal(data));
    }

    get getAllAnimals(): IAnimal[] {
        return this._animals.map((p : Animal ) => p.toJSON());
    }

    public getAnimalById(id :number): Animal | undefined {
        return this._animals.find((p : Animal) => p.id === id);
    }
}