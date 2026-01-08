import { Component } from '@angular/core';
import { ComponentField } from '../../components/field/field';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ComponentField],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class ContactComponent {

}
