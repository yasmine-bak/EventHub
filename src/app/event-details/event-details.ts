import { Component, computed, input } from '@angular/core';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../event-list/events';
@Component({
  selector: 'app-event-details',
  imports: [RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  readonly id = input.required<string>();
  readonly selected = computed(() => EVENTS.find((event) => String(event.id) === this.id()));
}
