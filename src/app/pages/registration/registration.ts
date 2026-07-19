import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// Componentes auxiliares
import { StepIndicator } from '../../components/step-indicator/step-indicator';

// Steps
import { Step1Welcome } from './steps/step1-welcome/step1-welcome';
import { Step2Pf } from './steps/step2-pf/step2-pf';
import { Step2Pj } from './steps/step2-pj/step2-pj';
import { Step3Senha } from './steps/step3-senha/step3-senha';
import { Step4Revisao } from './steps/step4-revisao/step4-revisao';
import { StepResult } from './steps/step-result/step-result';

@Component({
  selector: 'app-registration',
  standalone: true,
  templateUrl: './registration.html',
  styleUrls: ['./registration.scss'],
  imports: [
    CommonModule,
    StepIndicator,
    Step1Welcome,
    Step2Pf,
    Step2Pj,
    Step3Senha,
    Step4Revisao,
    StepResult
  ]
})
export class Registration {
  step: number = 1;
  tipoPessoa: 'pf' | 'pj' | '' = '';

  // Exemplo básico de dados centralizados
  formData = {
    email: '',
    tipoPessoa: '',
    nome: '',
    cpf: '',
    dataNascimento: '',
    razaoSocial: '',
    cnpj: '',
    dataAbertura: '',
    telefone: '',
    senha: ''
  };

  get currentStepComponent() {
    if (this.step === 1) return Step1Welcome;
    if (this.step === 2 && this.tipoPessoa === 'pf') return Step2Pf;
    if (this.step === 2 && this.tipoPessoa === 'pj') return Step2Pj;
    if (this.step === 3) return Step3Senha;
    if (this.step === 4) return Step4Revisao;
    if (this.step === 5) return StepResult;
    return Step1Welcome;
  }

  nextStep() {
    alert('Próximo passo');
    if (this.step < 5) this.step++;
  }

  backStep() {
    if (this.step > 1) this.step--;
  }

  updateTipoPessoa(tipo: 'pf' | 'pj') {
    this.tipoPessoa = tipo;
    this.formData.tipoPessoa = tipo;
  }
}
