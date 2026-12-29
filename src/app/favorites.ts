import { Injectable, signal, computed } from '@angular/core';
@Injectable({ providedIn: 'root' })
export class Favorites {
  readonly ids = signal<number[]>([]);
  readonly count = computed(() => this.ids().length);
}
