import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
    selector: 'app-team-rank-cell',
    standalone: true,
    template: `
    <div class="team-rank-cell">
      <span class="team-rank-cell__value">#{{ rank() }}</span>
      <span class="team-rank-cell__division">{{ conference() }} {{ division() }}</span>
    </div>
  `,
    styles: `
    .team-rank-cell {
      display: flex;
      flex-direction: column;

      &__value {
        font-weight: 700;
        font-size: 1.1rem;
      }

      &__division {
        font-size: 0.8rem;
        color: #777;
      }
    }
  `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamRankCellComponent {
    public readonly rank = input.required<number>();
    public readonly conference = input.required<string>();
    public readonly division = input.required<string>();
}
