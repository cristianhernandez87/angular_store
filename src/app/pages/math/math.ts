import { Component, Input } from '@angular/core';
import { ComponentField } from "../../components/field/field";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { ListTasksComponent } from '../../components/list-tasks/list-tasks';

@Component({
  selector: 'app-math',
  standalone: true,
  imports: [ComponentField, FormsModule, ReactiveFormsModule, ListTasksComponent],
  templateUrl: './math.html',
  styleUrl: './math.scss',
})
export class MathComponent {
  
  mathResult = 0;

  mathForm = new FormGroup({
    valueA: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
    valueB: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
    valueC: new FormControl<number>(0, { nonNullable: true, validators: [Validators.required] }),
  });

  calculateSum() {
    // 4. Accedemos a los valores de forma segura
    if (this.mathForm.valid) {
      // getRawValue() es genial porque te trae el objeto tipado {valueA: number, valueB: number}
      const values = this.mathForm.getRawValue();
      this.mathResult = values.valueA + values.valueB + values.valueC;
    }
  }

  reset() {
    this.mathForm.reset(); 
    this.mathResult = 0;
  }
}
