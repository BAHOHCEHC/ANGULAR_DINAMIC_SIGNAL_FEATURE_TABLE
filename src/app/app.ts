import { Component, inject, signal } from '@angular/core';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { switchMap } from 'rxjs';
import { NflApiService } from './core/services/nfl-api.service';
import { NflQueryParams } from './core/models/nfl.models';
import { NflTableComponent } from './features/nfl-table/components/table/nfl-table.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NflTableComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly nflApiService = inject(NflApiService);

  protected readonly queryParams = signal<NflQueryParams>({
    page: 1,
    pageSize: 10,
  });

  protected readonly teamsData = toSignal(
    toObservable(this.queryParams).pipe(
      switchMap((params) => this.nflApiService.getTeams(params))
    ),
    {
      initialValue: {
        data: [],
        total: 0,
        page: 1,
        pageSize: 10,
        totalPages: 0,
      },
    }
  );

  /**
   * Отримує нові параметри пагінації від таблиці та оновлює сигнал запиту.
   * @param params Нові параметри запиту.
   */
  protected onPageChange(params: NflQueryParams): void {
    this.queryParams.set(params);
  }
}
