import { Component, computed, inject, signal } from '@angular/core';
import { EVENTS } from './events';
import { EventCard } from '../event-card/event-card';
import { Favorites } from '../favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  readonly events = signal(EVENTS);
  readonly categories = ['All', ...new Set(EVENTS.map((event) => event.category))];
  readonly category = signal('All');
  readonly favorites = inject(Favorites);
  readonly onlyFavorites = signal(false);
  readonly visible = computed(() =>
    this.events().filter(
      (event) =>
        (this.category() === 'All' || this.category() === event.category) &&
        (!this.onlyFavorites() || this.favorites.ids().includes(event.id)),
    ),
  );
  toggleFavorite(id: number) {
    this.favorites.ids.update((ids) =>
      ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id],
    );
  }
  reset() {
    this.category.set('All');
    this.onlyFavorites.set(false);
  }
}
