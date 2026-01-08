import { Component, Input, forwardRef } from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common'; // Necesario para ngSwitch, ngFor

@Component({
  selector: 'app-field',
  standalone: true,
  imports: [CommonModule, FormsModule], // Importamos FormsModule para usar ngModel interno si queremos
  templateUrl: './field.html',
  styleUrl: './field.scss',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ComponentField),
      multi: true
    }
  ]
})
export class ComponentField implements ControlValueAccessor {

  @Input() label = '';
  @Input() type: 'text' | 'number' | 'email' | 'password' | 'select' | 'checkbox' | 'radio' | 'textarea' = 'text';
  @Input() id = '';
  @Input() placeholder = '';
  @Input() options: { label: string; value: any }[] = [];
  @Input() wrapperClass = '';

  value: any = '';
  isDisabled = false;

  // Funciones placeholder que Angular reemplazará
  onChange = (_: any) => {};
  onTouched = () => {};

  // 1. Escribe el valor desde el modelo (Angular) a la vista
  writeValue(value: any): void {
    this.value = value;
  }

  // 2. Registra la función que llamaremos cuando el valor cambie en la UI
  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  // 3. Registra la función para cuando el usuario "toca" el campo (blur)
  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  // 4. Maneja el estado deshabilitado
  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  // --- Lógica de actualización desde el Template ---

  updateValue(event: Event) {
    const input = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
    let newValue: any = input.value;

    // Validación y conversión de tipos "en caliente"
    if (this.type === 'number') {
      newValue = input.value === '' ? null : Number(input.value);
    } else if (this.type === 'checkbox') {
      newValue = (event.target as HTMLInputElement).checked;
    }

    this.value = newValue;
    this.onChange(newValue); // Avisamos a Angular del cambio
    this.onTouched(); // Marcamos como tocado
  }
  
  // Para Radio Buttons o Selects directos donde el evento ya trae el valor o es diferente
  selectOption(val: any) {
    this.value = val;
    this.onChange(val);
    this.onTouched();
  }
}