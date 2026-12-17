import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxCalendarComponent } from '@infragistics/igniteui-angular/calendar';
import { IgxDatePickerComponent } from '@infragistics/igniteui-angular/date-picker';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxCalendarComponent, IgxDatePickerComponent],
})
export class Home {}
