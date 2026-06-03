import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../Services/products';

@Component({
  selector: 'app-restapi',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './restapi.html',
  styleUrls: ['./restapi.css'],
})
export class Restapi {
  productList: any[] = [];

  constructor(private productService: ProductService) {
  }

  ngOnInit() {
    this.productService.getProductList().subscribe((res: any) => {
      console.log('Product List:', res);
      this.productList = res.products;
    });
  }
}
