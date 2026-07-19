import { Component } from '@angular/core';
import { Registration } from './pages/registration/registration';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Registration],
  template: `<app-registration />`
})
export class App {}
