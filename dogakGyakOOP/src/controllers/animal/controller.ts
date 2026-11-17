import type { Request,Response } from "express";
import { AnimalManager, type IAnimal } from "./animals.ts";

export const getAllAnimals = async (_req:Request, res:Response) => {
    const animals = new AnimalManager()
    res.send(
        await animals.allAnimals()
    )
}