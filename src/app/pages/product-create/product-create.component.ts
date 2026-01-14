import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-create.component.html',
  styleUrls: ['./product-create.component.css']
})
export class ProductCreateComponent {

  product = {
    name: '',
    price: 0
  };

  constructor(private productSrv: ProductService, private router: Router) {}

  save() {
    this.productSrv.create(this.product).subscribe(() => {
      this.router.navigate(['/products']);
    });
  }
}
