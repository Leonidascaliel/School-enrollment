import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Professor } from '../professor';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-product-component',
  standalone: false,
  templateUrl: './professors-component.html',
  styleUrl: './professors-component.css'
})
export class ProfessorsComponent implements OnInit{

// Removed duplicate onClickUpdate method

  professors: Professor[] = [];
  formGroupProduct: FormGroup;
  isEditing: boolean = false;
  
  constructor(private formBuilder: FormBuilder, private service: ProductService) {
    this.formGroupProduct = formBuilder.group({
      id: [''],
      name: [''],
      autor: [''],
      editora: [''],
      description: [''],
      ano: [''],
      price: [''],
    })

  }
  ngOnInit(): void {
    this.service.getAllProducts().subscribe({
      next: json => this.professors = json
    }
    );
  }
  save() {
    this.service.save(this.formGroupProduct.value).subscribe({
      next: json => {
        this.professors.push(json);
        this.formGroupProduct.reset();
        this.isEditing = false;
      }
    });
  }

  onClickDelete(product: Professor) {
    this.service.delete(product).subscribe({
      next: () => {
        this.professors = this.professors.filter(p => p.id !== product.id);
      }
    });
  }

  onClickUpdate(product: Professor) {
    this.formGroupProduct.setValue(product);
    this.isEditing = true;
  }
  update() {
    this.service.update(this.formGroupProduct.value).subscribe({
      next: (json: Professor) => {
        let index = this.professors.findIndex(p => p.id == json.id);
        this.professors[index] = json;
        this.formGroupProduct.reset();
        this.isEditing = false;
      }
    });
  }
}
