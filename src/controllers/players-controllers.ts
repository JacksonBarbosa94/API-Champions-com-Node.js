import { Request, Response } from 'express'; 
import * as service from '../service/players-service';
import router from '../routes';
import { noContent } from '../utils/http-helper';
import { StatisticsModel } from '../models/estatistcs.model';
import { playerModel } from '../models/player-model';

 
 export const getPlayer = async (req: Request, res: Response) => {// função para pegar os jogadores

    const httpResponse =  await service.getPlayerService();

    
    res.status(httpResponse.statusCode).json(httpResponse.body);
}

export const getPlayerById = async (req: Request, res: Response) => {// função para pegar um jogador por id

    const id  = parseInt(req.params.id as string);//
    const HttpResponse =  await service.getPlayerByIdService(id);
    res.status(HttpResponse.statusCode).json(HttpResponse.body);
     
}

export const postPlayer = async (req: Request, res: Response) => {// função para criar um jogador
    const bodyValue: playerModel = req.body;
    const httpResponse =  await service.createPlayerService(bodyValue);
    if(httpResponse){
        res.status(httpResponse.statusCode).json(httpResponse.body);
    }
}


export const deletePlayer = async (req: Request, res: Response) => {// função para deletar um jogador por id
    const id  = parseInt(req.params.id as string);
    const HttpResponse =  await service.deletePlayerService(id);

    res.status(HttpResponse.statusCode).json(HttpResponse.body);// resposta para deletar o jogador
}

export const updatePlayer = async (req: Request, res: Response) => {
    const id  = parseInt(req.params.id as string);
    const bodyValue: StatisticsModel = req.body;
    const HttpResponse =  await service.updatePlayer(id, bodyValue);

    res.status(HttpResponse.statusCode).json(HttpResponse.body);
}