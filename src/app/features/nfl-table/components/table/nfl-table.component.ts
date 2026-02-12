import {
    ChangeDetectionStrategy,
    Component,
    EventEmitter,
    Output,
    computed,
    input,
    signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { NflQueryParams, PaginatedTeams, Team } from '../../../../core/models/nfl.models';
import { TeamLogoCellComponent } from '../cells/team-logo-cell.component';
import { TeamNameCellComponent } from '../cells/team-name-cell.component';
import { TeamStatsCellComponent } from '../cells/team-stats-cell.component';
import { TeamRankCellComponent } from '../cells/team-rank-cell.component';
import { PlayoffStatusCellComponent } from '../cells/playoff-status-cell.component';

@Component({
    selector: 'app-nfl-table',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule,
        ReactiveFormsModule,
        TeamLogoCellComponent,
        TeamNameCellComponent,
        TeamStatsCellComponent,
        TeamRankCellComponent,
        PlayoffStatusCellComponent,
    ],
    templateUrl: './nfl-table.component.html',
    styleUrls: ['./nfl-table.component.scss'],
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NflTableComponent {
    public readonly data = input.required<PaginatedTeams>();
    public readonly loading = input<boolean>(false);
    public readonly error = input<string | null>(null);

    @Output() public readonly pageChange = new EventEmitter<NflQueryParams>();

    protected readonly searchTerm = signal<string>('');
    protected readonly pageSizeOptions = [5, 10, 20, 50];

    protected readonly teams = computed(() => this.data().data);
    protected readonly totalPages = computed(() => this.data().totalPages);
    protected readonly currentPage = computed(() => this.data().page);
    protected readonly pageSize = computed(() => this.data().pageSize);

    /**
     * Обробляє зміну сторінки та ініціює емісію події з новими параметрами.
     * @param page Номер сторінки.
     */
    public onPageChange(page: number): void {
        if (page < 1 || page > this.totalPages()) return;
        this.emitChange({ page });
    }

    /**
     * Обробляє зміну кількості елементів на сторінці.
     * Скидає сторінку на першу.
     * @param event Подія зміни вибору.
     */
    public onPageSizeChange(event: Event): void {
        const size = +(event.target as HTMLSelectElement).value;
        this.emitChange({ page: 1, pageSize: size });
    }

    /**
     * Оновлює термін пошуку та ініціює запит до сервера.
     * @param term Рядок пошуку.
     */
    public onSearch(term: string): void {
        this.searchTerm.set(term);
        this.emitChange({ page: 1, search: term });
    }

    /**
     * Обробляє сортування по вибраній колонці.
     * Наразі реалізовано просту зміну колонки сортування.
     * @param column Назва колонки для сортування.
     */
    public onSort(column: string): void {
        // Basic toggle logic for sort (could be expanded)
        this.emitChange({ page: 1, sortBy: column, sortOrder: 'desc' });
    }

    /**
     * Емітує подію зміни параметрів таблиці до батьківського компонента.
     * @param overrides Нові значення параметрів, що перекривають поточні.
     */
    private emitChange(overrides: Partial<NflQueryParams>): void {
        this.pageChange.emit({
            page: this.currentPage(),
            pageSize: this.pageSize(),
            search: this.searchTerm(),
            ...overrides,
        });
    }
}
