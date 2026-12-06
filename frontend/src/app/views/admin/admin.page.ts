import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AlertController, MenuController } from '@ionic/angular';
import { Observable } from 'rxjs';
import { Employee, employeeImage } from 'src/app/models/employee';
import { Technology, productImage } from 'src/app/models/technology';
import { EmployeeService } from 'src/app/services/employee.service';
import { GamingService } from 'src/app/services/gaming.service';
import { IMAGE_MAX_BYTES, IMAGE_TYPES, ImageService } from 'src/app/services/image.service';

type Section = 'home' | 'products' | 'employees';

/** Elemento de la lista con los campos comunes que muestra la cuadricula */
interface Item {
  id: number;
  name: string;
  /** Precio (productos) o puesto (empleados) */
  detail: string;
  image: string;
}

@Component({
  selector: 'app-admin',
  templateUrl: './admin.page.html',
  styleUrls: ['./admin.page.scss'],
})
export class AdminPage {
  section: Section = 'home';
  items: Item[] = [];
  /** Nombres de las fotos ya existentes de la seccion, para sugerirlas en el formulario */
  knownImages: string[] = [];
  form: FormGroup;
  formOpen = false;
  submitted = false;
  saving = false;
  uploading = false;
  /** Error de la ultima subida de imagen, o '' */
  uploadError = '';
  /** id del elemento que se edita, o null si es uno nuevo */
  editingId: number | null = null;

  constructor(
    private fb: FormBuilder,
    private technologyService: GamingService,
    private employeeService: EmployeeService,
    private imageService: ImageService,
    private alertCtrl: AlertController,
    private menu: MenuController,
    private router: Router,
  ) {}

  get f() {
    return this.form.controls;
  }

  get isProducts(): boolean {
    return this.section === 'products';
  }

  /** Texto singular de la seccion para titulos y mensajes */
  get noun(): string {
    return this.isProducts ? 'product' : 'employee';
  }

  /** Ruta de la imagen segun la seccion. name: fichero de assets o URL */
  image(name: string): string {
    return this.isProducts ? productImage(name) : employeeImage(name);
  }

  /** Cambia de seccion desde el menu lateral. section: seccion a mostrar */
  open(section: Section): void {
    this.section = section;
    this.formOpen = false;
    this.menu.close();
    if (section !== 'home') {
      this.form = this.isProducts
        ? this.fb.group({
            name: ['', [Validators.required, Validators.maxLength(60)]],
            // Numero con hasta 2 decimales; el "$" se anade al guardar si no lo lleva
            detail: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?\$?$/)]],
            image: ['', [Validators.required, Validators.maxLength(255)]],
          })
        : this.fb.group({
            name: ['', [Validators.required, Validators.maxLength(20)]],
            detail: ['', [Validators.required, Validators.maxLength(50)]],
            image: ['', [Validators.required, Validators.maxLength(255)]],
          });
      this.load();
    }
  }

  logOut(): void {
    this.menu.close();
    this.router.navigateByUrl('/login');
  }

  /** Carga la lista de la seccion y la pasa al formato comun Item */
  load(): void {
    const toItems: Observable<Item[]> = this.isProducts
      ? new Observable((sub) => this.technologyService.getGaming().subscribe((l) => sub.next((l || []).map(
          (p: Technology) => ({ id: p.id, name: p.name, detail: p.price, image: p.filename })))))
      : new Observable((sub) => this.employeeService.getEmployee().subscribe((l) => sub.next((l || []).map(
          (e: Employee) => ({ id: e.id, name: e.name, detail: e.description, image: e.fileName })))));
    toItems.subscribe((items) => {
      this.items = items;
      this.knownImages = [...new Set(items.map((i) => i.image).filter((n) => n && !/^https?:/i.test(n) && !n.startsWith('/')))].sort();
    });
  }

  newItem(): void {
    this.editingId = null;
    this.form.reset({ name: '', detail: '', image: '' });
    this.submitted = false;
    this.uploadError = '';
    this.formOpen = true;
  }

  /** Abre el formulario con los datos de un elemento. item: elemento a editar */
  edit(item: Item): void {
    this.editingId = item.id;
    this.form.reset({ name: item.name, detail: item.detail, image: item.image });
    this.submitted = false;
    this.uploadError = '';
    this.formOpen = true;
  }

  /**
   * Sube la imagen elegida y la pone en el campo Image.
   * @param input campo de tipo file del formulario
   */
  uploadImage(input: HTMLInputElement): void {
    const file = input.files && input.files[0];
    input.value = ''; // Permite volver a elegir el mismo archivo
    if (!file) {
      return;
    }
    // Misma comprobacion que el backend, para avisar sin esperar al servidor (el backend la repite)
    if (!IMAGE_TYPES.includes(file.type)) {
      this.uploadError = 'Only JPG, PNG or WebP images.';
      return;
    }
    if (file.size > IMAGE_MAX_BYTES) {
      this.uploadError = 'The image must be 2 MB or smaller.';
      return;
    }
    this.uploadError = '';
    this.uploading = true;
    this.imageService.upload(file).subscribe(
      (fileName) => {
        this.uploading = false;
        this.form.patchValue({ image: fileName });
      },
      (err) => {
        this.uploading = false;
        this.uploadError = (err.error && err.error.error) || 'The image could not be uploaded.';
      },
    );
  }

  cancel(): void {
    this.formOpen = false;
  }

  /** Crea o modifica el elemento del formulario y recarga la lista */
  save(): void {
    this.submitted = true;
    if (this.form.invalid || this.saving) {
      return;
    }
    const v = this.form.value;
    const name = v.name.trim();
    const image = v.image.trim();
    const id = this.editingId;
    let request: Observable<unknown>;
    if (this.isProducts) {
      const p = { name, price: v.detail.endsWith('$') ? v.detail : v.detail + '$', filename: image } as Technology;
      request = id === null ? this.technologyService.createTechnology(p) : this.technologyService.modifyTechnology(p, id);
    } else {
      const e = { name, description: v.detail.trim(), fileName: image } as Employee;
      request = id === null ? this.employeeService.createEmployee(e) : this.employeeService.modifyEmployee(e, id);
    }
    this.saving = true;
    request.subscribe(() => {
      this.saving = false;
      this.formOpen = false;
      this.load();
    });
  }

  /** Pide confirmacion y borra el elemento. item: elemento a borrar */
  async confirmDelete(item: Item): Promise<void> {
    const alert = await this.alertCtrl.create({
      header: `Delete ${this.noun}`,
      message: `Delete "${item.name}"? This can't be undone.`,
      buttons: [
        { text: 'Cancel', role: 'cancel' },
        {
          text: 'Delete',
          role: 'destructive',
          handler: () => {
            const del: Observable<unknown> = this.isProducts
              ? this.technologyService.deleteTechnology(item.id)
              : this.employeeService.deleteEmployee(item.id);
            del.subscribe(() => this.load());
          },
        },
      ],
    });
    await alert.present();
  }
}
