import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BaseButton } from '../../../../components/base-button/base-button';

@Component({
  selector: 'app-step1-welcome',
  standalone: true,
  imports: [CommonModule, BaseButton],
  templateUrl: './step1-welcome.html',
  styleUrls: ['./step1-welcome.scss']
})
export class Step1Welcome {
  @Output() next = new EventEmitter<void>();

  continuar() {
    this.next.emit();
  }
}
