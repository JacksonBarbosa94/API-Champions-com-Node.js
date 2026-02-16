import { StatisticsModel } from "../models/estatistcs.model";
import { playerModel } from "../models/player-model";


const database: playerModel[] = [// simulando um banco de dados com uma lista de jogadores
     {
    id: 1,
    name: 'Lionel Messi',
    clube: 'Inter Miami',
    nationality: 'Argentina',
    position: 'Forward',
    statistics: {
      overall: 90,
      pace: 85,
      shooting: 92,
      passing: 91,
      dribbling: 95,
      defending: 38,
      physical: 70,
    },
  },
  {
    id: 2,
    name: 'Cristiano Ronaldo',
    clube: 'Al Nassr',
    nationality: 'Portugal',
    position: 'Forward',
    statistics: {
      overall: 89,
      pace: 82,
      shooting: 93,
      passing: 87,
      dribbling: 90,
      defending: 35,
      physical: 80,
    },
  },
  {
    id: 3,
    name: 'Neymar Jr',
    clube: 'Al Hilal',
    nationality: 'Brazil',
    position: 'Forward',
    statistics: {
      overall: 92,
      pace: 88,
      shooting: 90,
      passing: 89,
      dribbling: 96,
      defending: 37,
      physical: 75,
    },
  },
  {
    id: 4,
    name: 'Kylian Mbappé',
    clube: 'Paris Saint-Germain',
    nationality: 'France',
    position: 'Forward',
    statistics: {
      overall: 91,
      pace: 96,
      shooting: 89,
      passing: 84,
      dribbling: 92,
      defending: 40,
      physical: 78,
    },
  },
];

export const findAllPlayers = async (): Promise<playerModel[]> => { // função para encontrar todos os jogadores
    return database;
}

export const findPlayerById = async (id: number): Promise<playerModel | undefined> => { // função para encontrar um jogador por id
    return  database.find(player => player.id === id);
    
}

export const  insertPlayer = async (player: playerModel): Promise<void> => {// função para inserir um jogador
    database.push(player);
 }

export const deleteOnePlayer = async (id: number) => {// função para deletar um jogador por id
    const index = database.findIndex(player => player.id === id);
    if (index !== -1) {
        database.splice(index, 1);
        return true;  
    }
    return false;
    
}


export const findAndModifyPlayer = async (id: number, statistics: StatisticsModel): Promise<playerModel> => {
   const playerIndex = database.findIndex(player => player.id === id);
    if (playerIndex !== -1) {
        database[playerIndex].statistics = statistics;
        
    }
    return database[playerIndex];
}