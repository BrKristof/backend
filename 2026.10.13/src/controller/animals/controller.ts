import type { Request, Response } from "express";
import data from "../../app/data/data.ts"
import { IAnimal,Animal,AnimalManager } from "./animals.ts";

export const getAllAnimals = (req: Request, res: Response) => {
    const animalManager = new AnimalManager(data);
    res.send(
        animalManager.getAllAnimals
    )
}

export const getAnimalById = (req: Request, res: Response) => {
    const animals = new AnimalManager(data);
    const animalID: number = parseInt(req.params.id as string);
    console.log("Animal ID:", animalID);
    const animal : Animal | undefined = animals.getAnimalById(animalID);
    if(animal) {
        res.send(animal);
        return
    } else {
        res.status(404).send("Animal not found");
    }
}