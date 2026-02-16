import * as HttpResponse from '../utils/http-helper';
import * as repository from '../repositories/clubs-repository';
export const getClubesService = async () => {
    const data = await repository.findAllClubs();
    const response = await HttpResponse.ok(data);
    return response;
}