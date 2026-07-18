import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input-field',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './input-field.html',
  styleUrl: './input-field.scss'
})
export class InputFieldComponent {
  @Input() label = '';
  @Input() placeholder = '';
  @Input() name = '';
  @Input() type: string = 'text';
  @Input() error: string = '';
  @Input() model: any = '';

  currentInputType = 'text';
  private visibilityTimeout: any = null;

  get maxLength() {
    switch (this.type) {
      case 'cpf': return 14;
      case 'cnpj': return 18;
      case 'phone': return 14;
      default: return undefined;
    }
  }

  ngOnInit() {
    this.currentInputType = ['cpf', 'cnpj', 'phone'].includes(this.type) ? 'text' : this.type;
  }

  onInputChange(value: string) {
    if (this.type === 'cpf') this.model = this.formatCPF(value);
    else if (this.type === 'cnpj') this.model = this.formatCNPJ(value);
    else if (this.type === 'phone') this.model = this.formatPhone(value);
    else this.model = value;

    if (this.type === 'password') {
      this.currentInputType = 'text';
      clearTimeout(this.visibilityTimeout);
      this.visibilityTimeout = setTimeout(() => {
        this.currentInputType = 'password';
      }, 2000);
    }
  }

  formatCPF(value: string): string {
    return value
      .replace(/\D/g, '')
      .slice(0, 11)
      .replace(/(\\d{3})(\\d)/, '$1.$2')
      .replace(/(\\d{3})(\\d)/, '$1.$2')
      .replace(/(\\d{3})(\\d{1,2})$/, '$1-$2');
  }

  formatCNPJ(value: string): string {
    return value
      .replace(/\D/g, '')
      .slice(0, 14)
      .replace(/^(\d{2})(\d)/, '$1.$2')
      .replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})\.(\d{3})(\d)/, '.$1.$2/$3')
      .replace(/(\d{4})(\d{1,2})$/, '$1-$2');
  }

  formatPhone(value: string): string {
    return value
      .replace(/\D/g, '')
      .slice(0, 10)
      .replace(/^(\d{2})(\d)/, '($1) $2')
      .replace(/(\d{4})(\d{1,4})$/, '$1-$2');
  }
}
