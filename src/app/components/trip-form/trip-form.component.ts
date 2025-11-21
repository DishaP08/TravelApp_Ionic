import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import {
  ModalController, IonHeader, IonToolbar, IonTitle, IonButtons, IonButton,
  IonContent, IonList, IonItem, IonInput, IonTextarea, IonSelect,
  IonSelectOption, IonDatetime, IonDatetimeButton, IonModal, IonLabel
} from '@ionic/angular/standalone';
import { Trip } from 'src/app/models/trip.model';
import { Destination } from 'src/app/models/destination.model';
import { DestinationService } from 'src/app/services/destination';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-trip-form',
  templateUrl: './trip-form.component.html',
  styleUrls: ['./trip-form.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule, 
    IonHeader, IonToolbar, IonTitle, IonButtons,
    IonButton, IonContent, IonList, IonItem, IonInput, IonTextarea, IonSelect,
    IonSelectOption, IonDatetime, IonDatetimeButton, IonModal, IonLabel
  ]
})
export class TripFormComponent implements OnInit {
  
  @Input() trip: Trip | null = null;
  form: FormGroup;
  isEditMode = false;
  public destinations$!: Observable<Destination[]>;

  constructor(
    private modalCtrl: ModalController,
    private destinationService: DestinationService
  ) {
    this.form = new FormGroup({
      destinationId: new FormControl(null, Validators.required),
      startDate: new FormControl(new Date().toISOString(), Validators.required),
      endDate: new FormControl(new Date().toISOString(), Validators.required),
      caption: new FormControl(''),
      rating: new FormControl(3, [Validators.required, Validators.min(1), Validators.max(5)]),
      imageUrl: new FormControl(''),
      highlights: new FormControl(''),
    });
  }

  get startDateControl(): FormControl {
    return this.form.get('startDate') as FormControl;
  }

  get endDateControl(): FormControl {
    return this.form.get('endDate') as FormControl;
  }

  ngOnInit() {
    this.destinations$ = this.destinationService.getAllDestinations();
    this.isEditMode = !!this.trip;
    if (this.isEditMode && this.trip) {
      this.form.patchValue({
        destinationId: this.trip.destinationId,
        startDate: this.trip.startDate,
        endDate: this.trip.endDate,
        caption: this.trip.caption,
        rating: this.trip.rating,
        imageUrl: this.trip.imageUrl,
        highlights: this.trip.highlights,
      });
    }
  }
  
  updateStartDate(event: any) {
    this.form.patchValue({ startDate: event.detail.value });
  }

  updateEndDate(event: any) {
    this.form.patchValue({ endDate: event.detail.value });
  }
  
  onSubmit() {
    if (this.form.valid) {
      this.modalCtrl.dismiss(this.form.value, 'submit');
    }
  }

  onCancel() {
    this.modalCtrl.dismiss(null, 'cancel');
  }
}