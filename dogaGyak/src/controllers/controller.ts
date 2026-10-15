import type { Request, Response } from "express";
import data from "../app/kerekpar.ts"

export const getBikes = (_req: Request, res:Response) => {
    res.json(data)
}

export const getBikeById = (req: Request, res:Response) => {
    const bike = data.find(x => x.id === Number(req.params.id))

    if(!bike){
        res.status(404).send("Nincs ilyen adat")
        return
    }

    res.json(bike)
}

export const addBike = (req: Request, res:Response) => {
    const {nev,leiras,ar,raktaron,kep} = req.body ?? {}

    if(!nev || !leiras || !ar || !raktaron || !kep){
        res.status(404).send("Nem megfelelő adat")
        return
    }

    const newBike = {
        id: Math.max(0,...data.map(x => x.id)) +1,
        nev,leiras,ar,raktaron,kep
    }

    data.push(newBike)
    res.status(201).send(newBike.id)
}

export const reWriteBike = (req: Request, res:Response) => {
    const id = Number(req.params.id)
    const index = data.findIndex(x => x.id === id)
    const bike = data.find(x => x.id === id)

    if(index === -1){
        res.status(404).send("Az elem nem létezik")
        return
    }

    let {nev,leiras,ar,raktaron,kep} = req.body ?? {}

    if(!req.body){
        res.status(400).send("Az adatok nem megfelelőek!")
        return
    }
    
    if(!nev){
        nev = bike?.nev
    }
    if(!leiras){
        leiras = bike?.leiras
    }
    if(!ar){
        ar = bike?.ar
    }
    if(!raktaron){
        raktaron = bike?.raktaron
    }
    if(!kep){
        kep = bike?.kep
    }
    

    data[index] = {id,nev,leiras,ar,raktaron,kep}
    res.status(200).send("Sikeres módosítás")
}


export const deleteBike = (req: Request, res:Response) => {
    const index = data.findIndex(x => x.id === Number(req.params.id))

    if(index === -1){
        res.status(404).send("A kerékpár nem létezik!")
        return
    }

    data.splice(index,1)
    res.status(204).send("Sikeres törlés")
}