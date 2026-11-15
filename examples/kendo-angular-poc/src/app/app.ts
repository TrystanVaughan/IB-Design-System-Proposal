import { Component } from '@angular/core';
import { ButtonsModule } from '@progress/kendo-angular-buttons';
import { DropDownsModule } from '@progress/kendo-angular-dropdowns';
import { InputsModule } from '@progress/kendo-angular-inputs';
import { GridModule } from '@progress/kendo-angular-grid';
import { DialogsModule } from '@progress/kendo-angular-dialog';
import { TooltipsModule } from '@progress/kendo-angular-tooltip';
import { ChartsModule } from '@progress/kendo-angular-charts';
@Component({
  selector: 'app-root',
  imports: [ButtonsModule, DropDownsModule, InputsModule, GridModule, DialogsModule, TooltipsModule, ChartsModule],
  templateUrl: './app.html',
})
export class App {
  items = ['Marking', 'Moderation', 'Standardisation'];
  rows = [{ name: 'Script 001', status: 'Marked', mark: 42 }, { name: 'Script 002', status: 'Flagged', mark: 17 }, { name: 'Script 003', status: 'Pending', mark: 0 }];
  series = [{ name: 'A', data: [4, 6, 3] }, { name: 'B', data: [2, 5, 7] }, { name: 'C', data: [6, 1, 4] }];
  cats = ['PYP', 'MYP', 'DP'];
  open = false;
  setTheme(t: string) { document.documentElement.dataset['theme'] = t; }
}
