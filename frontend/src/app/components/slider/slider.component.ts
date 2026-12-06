import { Component, OnInit, ViewChild } from '@angular/core';
import { IonSlides } from '@ionic/angular';
import { Employee, employeeImage } from 'src/app/models/employee';
import { EmployeeService } from 'src/app/services/employee.service';

@Component({
  selector: 'app-slider',
  templateUrl: './slider.component.html',
  styleUrls: ['./slider.component.scss'],
})

export class SliderComponent implements OnInit {
  @ViewChild(IonSlides) slides: IonSlides

  public employee: Array<Employee> = [];
  /** Ruta de la foto de un empleado (fichero de assets o URL) */
  image = employeeImage;
  
  constructor(private employeeService: EmployeeService){}
  ngOnInit(): void {
    this.employeeService.getEmployee().subscribe((b: Array<Employee>) => {
      this.employee = b;
    })
  }
  viewEntered = false;
  // 2 empleados en movil, 3 en tablet y 4 en escritorio
  slideOptions = {
    initialSlide: 0,
    speed: 400,
    slidesPerView: 2,
    spaceBetween: 12,
    loop: true,
    autoplay: { delay: 3000, disableOnInteraction: false },
    breakpoints: {
      640: { slidesPerView: 3, spaceBetween: 16 },
      960: { slidesPerView: 4, spaceBetween: 16 }
    }
  };
  
  ionViewDidEnter() {
    this.viewEntered=true;
  }

  ionViewWillLeave(){  
    this.slides.stopAutoplay();
  }
  
  ionViewWillEnter(){
    try{
      this.slides.startAutoplay();
    }catch{
      console.log("El slider da error la primera vez")
    }
  }
  
  slideChanged(){
    this.slides.startAutoplay();
  }
  
  afterslidesLoad() {
    this.slides.startAutoplay();
  }
}
