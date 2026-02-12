import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
    selector: 'app-team-name-cell',
    standalone: true,
    template: `
    <div class="team-name-cell">
      <span class="team-name-cell__full">{{ fullName() }}</span>
      <span class="team-name-cell__short">{{ name() }}</span>
    </div>
  `,
    styles: `
    @use '../../../../../styles/variables' as var;

    .team-name-cell {
      display: flex;
      flex-direction: column;

      &__full {
        font-weight: 600;
        color: var(--primary-color);
      }

      &__short {
        font-size: 0.85rem;
        color: #666;
      }
    }
  `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamNameCellComponent {
    public readonly name = input.required<string>();
    public readonly fullName = input.required<string>();
}
