import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams, HttpResponse } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { NflQueryParams, PaginatedTeams, Team } from '../models/nfl.models';

@Injectable({
    providedIn: 'root',
})
export class NflApiService {
    private readonly http = inject(HttpClient);
    private readonly apiUrl = 'http://localhost:3001/teams';

    /**
     * Отримує пагінований список команд NFL з можливістю фільтрації, сортування та пошуку.
     * @param params Параметри запиту (сторінка, розмір сторінки, конференція, сортування, пошук).
     * @returns Observable з пагінованими даними про команди.
     */
    public getTeams(params: NflQueryParams): Observable<PaginatedTeams> {
        let httpParams = new HttpParams()
            .set('_page', params.page.toString())
            .set('_limit', params.pageSize.toString());

        if (params.conference) {
            httpParams = httpParams.set('conference', params.conference);
        }

        if (params.sortBy) {
            httpParams = httpParams.set('_sort', params.sortBy);
            httpParams = httpParams.set('_order', params.sortOrder || 'asc');
        }

        if (params.search) {
            httpParams = httpParams.set('q', params.search);
        }

        return this.http
            .get<Team[]>(this.apiUrl, { params: httpParams, observe: 'response' })
            .pipe(
                map((response: HttpResponse<Team[]>) => {
                    const totalCount = parseInt(response.headers.get('X-Total-Count') || '0', 10);
                    const data = response.body || [];
                    const totalPages = Math.ceil(totalCount / params.pageSize);

                    return {
                        data,
                        total: totalCount,
                        page: params.page,
                        pageSize: params.pageSize,
                        totalPages,
                    };
                })
            );
    }
}
