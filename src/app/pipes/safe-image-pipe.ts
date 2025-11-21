import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'safeImage',
  standalone: true
})
export class SafeImagePipe implements PipeTransform {

  transform(value: string | null | undefined): string {
    const placeholder = 'assets/placeholder.png'; 

    if (!value || value.trim() === '') {
     
      return placeholder;
    }

   
    if (value.startsWith('http')) {
      return value;
    }

    
    return placeholder;
  }
}