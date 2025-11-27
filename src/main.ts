import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { SignalCounter } from './app/signal-counter/signal-counter';

@Component({
  selector: 'app-root',
  imports: [SignalCounter],
  template: `
  <app-signal-counter/>
  `,
})
export class App {
  name = 'Angular';
}

bootstrapApplication(App);
