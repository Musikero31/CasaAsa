import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { environment } from "../../../../environments/environment";

@Injectable({
    providedIn: 'root'
})
export class MenuOfTheDayApiService {
    private _http = inject(HttpClient);
    private readonly _baseUrl = environment.apiUrl;

    constructor() {}

    
}