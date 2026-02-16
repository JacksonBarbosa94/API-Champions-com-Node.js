import { clubModel } from "../models/model-clubs";
import fs from "fs/promises";


 const database = [
        {
            id: 1,
            name: "Real Madrid",
           }
     ]

export const findAllClubs = async (): Promise<clubModel[]> => { // função para encontrar todos os clubes
    const data = await fs.readFile("src/data/clubs.json", "utf-8");
    const clubes: clubModel[] = JSON.parse(data);
    return clubes;
}