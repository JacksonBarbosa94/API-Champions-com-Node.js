import { Request, Response } from 'express';    
import * as service from '../service/clubes-services';

export const getClubes = async (req: Request, res: Response) => {
    const response = await service.getClubesService();
    res.status(response.statusCode).json(response.body);
}