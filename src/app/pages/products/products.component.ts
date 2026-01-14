import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Router, NavigationEnd} from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { filter } from 'rxjs/operators';
import { ChangeDetectorRef } from '@angular/core';



@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {

  products: any[] = [];
  loading = true;

  constructor(private cdr: ChangeDetectorRef, private productSrv: ProductService, private router: Router) {}

  ngOnInit() {
    this.load();
  }
  load() {
    this.loading = true;
    this.productSrv.getAll().subscribe({
      next: data => {
        this.products = data;
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.products = [];
        this.loading = false;
      }
    });
  }

  delete(id: string) {
    if (!confirm('¿Eliminar producto?')) return;

    this.productSrv.delete(id).subscribe(() => {
      this.load();
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
