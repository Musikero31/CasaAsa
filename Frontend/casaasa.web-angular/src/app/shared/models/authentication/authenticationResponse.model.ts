import { CasaResponseModel } from "../casaresponse.model";

export interface AuthenticationResponseModel extends CasaResponseModel {
    success: boolean;
    message: string;
    errorCode: string;
    errors: string[];
}