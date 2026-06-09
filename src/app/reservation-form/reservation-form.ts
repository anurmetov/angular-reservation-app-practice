import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators , ReactiveFormsModule} from '@angular/forms';
import { ReservationService } from '../reservation/reservation-service';
import { Reservation } from '../models/reservation';
import { Router, ActivatedRoute } from '@angular/router';
import { Home } from '../home/home';


@Component({
  selector: 'app-reservation-form',
  imports: [ReactiveFormsModule, Home],
  templateUrl: './reservation-form.html',
  styleUrl: './reservation-form.css',
})
export class ReservationForm implements OnInit {

  reservationForm: FormGroup = new FormGroup([]);


  constructor(private formBuilder: FormBuilder, 
    private reservationService: ReservationService,
    private router: Router,
    private activatedRoute: ActivatedRoute){

  }


  ngOnInit(): void {
    this.reservationForm = this.formBuilder.group({
      checkInDate: ['', Validators.required],
      checkOutDate: ['', Validators.required],
      guestName: ['', Validators.required],
      guestEmail: ['', [Validators.required, Validators.email]],
      roomNumber: ['', Validators.required],
    })

    let id = this.activatedRoute.snapshot.paramMap.get('id')

    if(id) {
      let reservation = this.reservationService.getReservation(id).subscribe(reservation => {
        if(reservation) {
          this.reservationForm.patchValue(reservation)
        }
      })

    }
  }


  onSubmit() {
    if(this.reservationForm.valid) {
      let reservation: Reservation = this.reservationForm.value;      

      let id = this.activatedRoute.snapshot.paramMap.get('id')

      if(id) {
        
        this.reservationService.updateReservation(id, reservation).subscribe(() => {
          console.log("Updated succesfully")
        })
      } else {
        this.reservationService.addReservation(reservation).subscribe(() => {
          console.log("Added successfully")
        })
      }

      this.router.navigate(['/list'])
    }
  }
}
