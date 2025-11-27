import { Component, computed, effect, OnInit, signal } from '@angular/core';
import { Vehicle } from '../vehicle';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signal-counter',
  imports: [CommonModule, FormsModule],
  templateUrl: './signal-counter.html',
  styleUrl: './signal-counter.css',
})
export class SignalCounter implements OnInit {
  color = signal('red');
  names = signal<string[]>(['sam', 'john', 'james']);

  x = signal(1);
  y = signal(10);
  z = computed(() => this.x() + this.y());

  quantity = signal<number>(1);
  qtyAvailable = signal([1, 2, 3, 4, 5, 6]);
  selectedVehicle = signal<Vehicle>({ id: 1, name: 'Toyota', price: 400000 });
  vehicles = signal<Vehicle[]>([]);

  exPrice = computed(() => this.selectedVehicle().price * this.quantity());

  constructor() {
    console.log('initial color', this.color());
    this.color.set('yellow');
    console.log('new color', this.color());
    console.log('quantity', this.quantity());
    // this.quantity.update((qty) => qty * 2);
    console.log('updated quantity', this.quantity());
    //run when one or more of dependents signal changes
    effect(() => this.selectedVehicle());
  }
  ngOnInit(): void {
    this.names.update((names) => [...names, 'dickson']);
    console.log('updated names', this.names());
    this.y.set(30);
    console.log(this.z());
  }

  qtyEff = effect(() =>
    console.log('effect for change in quantity', this.quantity())
  );

  onQuantitySelected(qty: number) {
    this.quantity.set(qty);
  }
}
