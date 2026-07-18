// base-button.ts
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-base-button',
  standalone: true,
  templateUrl: './base-button.html',
  styleUrl: './base-button.scss',
  imports: [CommonModule]
})
export class BaseButton {
  @Input() variant: 'primary' | 'outline' = 'primary';
  @Input() disabled: boolean = false;
  @Output() onClick = new EventEmitter<void>();
}
