import { Router } from "express";
import * as PlayerController from "./controllers/players-controllers";
import * as ClubesController from "./controllers/clubes-controllers";

const router = Router();// criando as rotas para acessar os jogadores

router.get("/players",PlayerController.getPlayer);// rotas para acessar os jogadores
router.post("/players",PlayerController.postPlayer);// rota para acessar os jogadores
router.delete("/players/:id",PlayerController.deletePlayer);// rota para acessar jogador por id 
router.patch("/players/:id",PlayerController.updatePlayer);// rota para acessar jogador por id

router.get("/players/:id",PlayerController.getPlayerById);// rota para acessar jogador por id   

router.get("/clubs",ClubesController.getClubes);

export default router;
   