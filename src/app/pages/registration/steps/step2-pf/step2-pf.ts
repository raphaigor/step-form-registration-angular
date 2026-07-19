import { Component, EventEmitter, Input, Output, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { InputFieldComponent } from '../../../../components/input-field/input-field';
import { BaseButton } from '../../../../components/base-button/base-button';


@Component({
  selector: 'app-step2-pf',
  standalone: true,
  imports: [CommonModule, InputFieldComponent, BaseButton, FormsModule],
  templateUrl: './step2-pf.html',
  styleUrls: ['./step2-pf.scss']
})
export class Step2Pf {
  @Input() formData: any = {};
  readonly errors = input<any>({});

  @Output() back = new EventEmitter<void>();
  @Output() next = new EventEmitter<void>();

  voltar() {
    this.back.emit();
  }

  continuar() {
    this.next.emit();
  }
}
