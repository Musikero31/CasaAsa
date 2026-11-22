import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { environment } from "../../../../environments/environment";
import { MenuCategoryModel } from "../../models/menu/menu-category.model";
import { Observable } from "rxjs";
import { MenuDetailModel } from "../../models/menu/menu-detail.model";
import { CasaResponseModel } from "../../models/casaresponse.model";

@Injectable({
    providedIn: 'root'
})
export class MenuApiService {
    private _http = inject(HttpClient);
    private readonly _baseUrl = environment.apiUrl;

    constructor() {}

    getMenuCategories() : Observable<MenuCategoryModel[]>{
        return this._http.get<MenuCategoryModel[]>(`${this._baseUrl}/menu/GetMenuCategories`);
    }

    getMenuDetails(menuDetailId: number): Observable<MenuDetailModel> {
        return this._http.get<MenuDetailModel>(`${this._baseUrl}/menu/GetMenuDetails/${menuDetailId}`);
    }

    createNewMenu(menuData: MenuDetailModel): Observable<CasaResponseModel> {
        return this._http.post<CasaResponseModel>(`${this._baseUrl}/menu/CreateNewMenu`, menuData);
    }

    updateMenu(menuData: MenuDetailModel): Observable<CasaResponseModel> {
        return this._http.put<CasaResponseModel>(`${this._baseUrl}/menu/UpdateMenu`, menuData);
    }

    removeMenu(menuDetailId: number): Observable<CasaResponseModel> {
        return this._http.delete<CasaResponseModel>(`${this._baseUrl}/menu/RemoveMenu/${menuDetailId}`);
    }
}