import { ChangeDetectionStrategy, Component, input, computed } from '@angular/core';

@Component({
  selector: 'app-team-stats-cell',
  standalone: true,
  template: `
    <div class="team-stats-cell">
      <span class="team-stats-cell__record">{{ record() }}</span>
      <div class="team-stats-cell__last-five">
        @for (result of lastFive(); track $index) {
          <span
            class="team-stats-cell__result"
            [class.team-stats-cell__result--win]="result === 'W'"
            [class.team-stats-cell__result--loss]="result === 'L'"
          >
            {{ result }}
          </span>
        }
      </div>
    </div>
  `,
  styles: `
    .team-stats-cell {
      display: flex;
      flex-direction: column;
      gap: 4px;

      &__record {
        font-weight: bold;
      }

      &__last-five {
        display: flex;
        gap: 2px;
      }

      &__result {
        font-size: 0.7rem;
        padding: 1px 4px;
        border-radius: 2px;
        background-color: #eee;

        &--win {
          background-color: #d4edda;
          color: #155724;
        }

        &--loss {
          background-color: #f8d7da;
          color: #721c24;
        }
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamStatsCellComponent {
  public readonly wins = input.required<number>();
  public readonly losses = input.required<number>();
  public readonly ties = input.required<number>();
  public readonly lastFive = input.required<string[]>();

  /** Форматований рядок результатів команди (Перемоги-Поразки-Нічиї). */
  public readonly record = computed(() => `${this.wins()}-${this.losses()}-${this.ties()}`);
}
