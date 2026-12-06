import { Component, OnInit } from '@angular/core';
import { Technology, productImage } from 'src/app/models/technology';
import { GamingService } from 'src/app/services/gaming.service';

@Component({
  selector: 'app-database-search',
  templateUrl: './database-search.component.html',
  styleUrls: ['./database-search.component.scss'],
})
export class DatabaseSearchComponent implements OnInit {
  /** Productos cuyo nombre contiene el texto buscado (sin distinguir mayusculas) */
  public results: Array<Technology> = [];
  /** true cuando ya ha llegado la respuesta del backend (para no mostrar "sin resultados" antes de tiempo) */
  public loaded = false;
  /** Ruta de la foto de un producto (fichero de assets o URL) */
  image = productImage;

  constructor(private technologyService: GamingService) {}

  /** Texto que se busca, guardado por la pagina de tecnologia en el servicio */
  get searched(): string {
    return this.technologyService.getSearchedProduct() || '';
  }

  ngOnInit(): void {
    this.loadInfo();
  }

  ionViewWillEnter(): void {
    this.loadInfo();
  }

  /** Pide los productos al backend y filtra los que coinciden con la busqueda */
  loadInfo(): void {
    const term = this.searched.toLowerCase();
    this.technologyService.getGaming().subscribe((list: Array<Technology>) => {
      this.results = list.filter((b) => b.name.toLowerCase().includes(term));
      this.loaded = true;
    });
  }
}
