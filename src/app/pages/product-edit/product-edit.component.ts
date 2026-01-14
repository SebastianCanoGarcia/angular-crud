import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-product-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './product-edit.component.html',
  styleUrls: ['./product-edit.component.css']
})
export class ProductEditComponent implements OnInit {

  id!: string;
  product: any = {};

  constructor(
    private cdr: ChangeDetectorRef,
    private route: ActivatedRoute,
    private productSrv: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    this.id = this.route.snapshot.paramMap.get('id')!;
    this.productSrv.getOne(this.id).subscribe(p => {
      this.product = p;
      this.cdr.detectChanges();
    });
  }

  save() {
    this.productSrv.update(this.id, this.product).subscribe(() => {
      this.router.navigate(['/products']);
    });
  }
}
