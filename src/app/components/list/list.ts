import { Component } from '@angular/core';
import { ComponentProductCard } from "../product-card/product-card";

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [ComponentProductCard ],
  templateUrl: './list.html',
  styleUrl: './list.scss',
})
export class ComponentList {

}
