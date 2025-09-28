import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { IridsntBtn } from '@angular-demo/iridsnt-btn';

@Component({
  imports: [RouterModule, IridsntBtn],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'angular-demo';
  mode: 'light' | 'dark' = 'dark';

  toggleMode() {
    this.mode = this.mode === 'light' ? 'dark' : 'light';
  }

  setBackgroundColor(): string {
    return this.mode === 'light' ? '#F3F3F3' : '#0B0B0B';
  }

  setTextColor(): string {
    return this.mode === 'light' ? '#0B0B0B' : '#F3F3F3';
  }
}
