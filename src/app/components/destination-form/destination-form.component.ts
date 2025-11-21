import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonList, IonItem, IonInput, IonTextarea, IonSelect, IonSelectOption, ModalController } from '@ionic/angular/standalone';
import { Destination, DestinationCategory } from 'src/app/models/destination.model';

@Component({
  selector: 'app-destination-form',
  templateUrl: './destination-form.component.html',
  styleUrls: ['./destination-form.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonHeader, IonToolbar, IonTitle, IonButtons, IonButton, IonContent, IonList, IonItem, IonInput, IonTextarea, IonSelect, IonSelectOption
  ]
})
export class DestinationFormComponent implements OnInit {
  @Input() destination: Destination | null = null;
  form!: FormGroup;
  isEditMode = false;
  // Make the enum available to the template
  destinationCategories = Object.values(DestinationCategory);

  constructor(private modalCtrl: ModalController) { }

  ngOnInit() {
    this.isEditMode = !!this.destination;
    this.form = new FormGroup({
      name: new FormControl(this.destination?.name || '', Validators.required),
      country: new FormControl(this.destination?.country || '', Validators.required),
      category: new FormControl(this.destination?.category || DestinationCategory.CITY, Validators.required),
      description: new FormControl(this.destination?.description || '', Validators.required),
      imageUrl: new FormControl(this.destination?.imageUrl || ''),
      bestTimeToVisit: new FormControl(this.destination?.bestTimeToVisit || ''),
      highlights: new FormControl(this.destination?.highlights || ''),
    });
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