import { response } from "express";
import { StatisticsModel } from "../models/estatistcs.model";
import { playerModel } from "../models/player-model";
import * as PlayerRepositore from "../repositories/player-repository";
import * as HttpResponse from "../utils/http-helper";



export const getPlayerService = async () => {// função para pegar os jogadores
    const data = await PlayerRepositore.findAllPlayers();
    let response = null;
    if (data) {
        response = await HttpResponse.ok(data); 
    }else {
        response = await HttpResponse.noContent(data);
    }  
    
    return response;
}

export const getPlayerByIdService = async (id: number) => {// função para pegar um jogador por id
    const data = await PlayerRepositore.findPlayerById(id);
    let response = null;
    if (data) {
        response = await HttpResponse.ok(data); 
    }else {
        response = await HttpResponse.noContent(data);
    }  
    
    return response;
}

export const createPlayerService = async (player: playerModel) => {// função para criar um jogador

    let response = null;    
    //Verifica se está vazio
    if (Object.keys(player).length !== 0) {
      await PlayerRepositore.insertPlayer(player);
      response = await HttpResponse.created(player);
        
       // Verifica se o nome do jogador já existe 
    }else {
        response = await HttpResponse.badRequest();
    }
    
    return response;
    }


export const deletePlayerService = async (id: number) => {// função para deletar um jogador por id
    let response = null;
    const isDelited = await PlayerRepositore.deleteOnePlayer(id);
    if(isDelited){
        response = HttpResponse.ok({message: "Player deleted successfully"});
    }else{
        response = HttpResponse.badRequest();
    }
    return response;
}

export const  updatePlayer = async (id: number, statistics: StatisticsModel) => {// função para atualizar um jogador por id
    let response = null;    
    if (Object.keys(statistics).length === 0) {
        response = await HttpResponse.badRequest();
        
    }else { 
        const data = await PlayerRepositore.findAndModifyPlayer(id, statistics);
        response = await HttpResponse.ok(data);
    }
    return response;
}   