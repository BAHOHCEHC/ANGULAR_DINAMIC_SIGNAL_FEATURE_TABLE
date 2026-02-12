import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-team-logo-cell',
  standalone: true,
  template: `
    <div class="team-logo-cell">
      <img
        class="team-logo-cell__image"
        [src]="logoUrl()"
        [alt]="teamName()"
      />
    </div>
  `,
  styles: `
    .team-logo-cell {
      display: flex;
      align-items: center;
      justify-content: center;

      &__image {
        width: 40px;
        height: 40px;
        object-fit: contain;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamLogoCellComponent {
  public readonly logoUrl = input.required<string>();
  public readonly teamName = input.required<string>();
}
