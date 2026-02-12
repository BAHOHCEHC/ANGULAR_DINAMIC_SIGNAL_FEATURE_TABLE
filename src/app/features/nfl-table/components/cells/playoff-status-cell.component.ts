import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
    selector: 'app-playoff-status-cell',
    standalone: true,
    template: `
    <div class="playoff-status-cell">
      <span
        class="playoff-status-cell__badge"
        [class.playoff-status-cell__badge--eliminated]="status() === 'Eliminated'"
        [class.playoff-status-cell__badge--clinched]="status().startsWith('Clinched')"
        [class.playoff-status-cell__badge--hunt]="status() === 'In the Hunt'"
      >
        {{ status() }}
      </span>
    </div>
  `,
    styles: `
    .playoff-status-cell {
      &__badge {
        display: inline-block;
        padding: 4px 8px;
        border-radius: 9999px;
        font-size: 0.75rem;
        font-weight: 600;
        background-color: #e9ecef;
        color: #495057;

        &--eliminated {
          background-color: #f8d7da;
          color: #721c24;
        }

        &--clinched {
          background-color: #d4edda;
          color: #155724;
        }

        &--hunt {
          background-color: #fff3cd;
          color: #856404;
        }
      }
    }
  `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlayoffStatusCellComponent {
    public readonly status = input.required<string>();
}
