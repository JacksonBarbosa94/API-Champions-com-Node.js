export interface playerModel {// criando a interface do jogador
    id: number;
    name: string;
    clube: string;
    nationality: string;
    position: string;
statistics: {
        overall: number;
        pace: number;
        shooting: number;
        passing: number;
        dribbling: number;
        defending: number;
        physical: number;
    };
}