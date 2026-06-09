import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../reservation/reservation-service';
import { Reservation } from '../models/reservation';
import { RouterLink } from "@angular/router";
import { Home } from "../home/home";

@Component({
  selector: 'app-reservation-list',
  imports: [RouterLink, Home],
  templateUrl: './reservation-list.html',
  styleUrl: './reservation-list.css',
})
export class ReservationList implements OnInit {

  reservations: Reservation[] = [];

  constructor(private reservationService: ReservationService){

  }

  ngOnInit(): void {
    this.reservationService.getReservations().subscribe(reservations => {
      this.reservations = reservations
    });
  }

  
  deleteReservation(id: string) {
    this.reservationService.deleteReservation(id).subscribe(() => {
      console.log("Deleted")
    })
  }

  
}
