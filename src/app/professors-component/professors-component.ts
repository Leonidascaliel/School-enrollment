import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Professors } from '../professor';
import { ProductService } from '../product-service';

@Component({
  selector: 'app-professors-component',
  standalone: false,
  templateUrl: './professors-component.html',
  styleUrl: './professors-component.css'
})
export class ProfessorsComponent implements OnInit{

  professor: Professors[] = [];
  formGroupProduct: FormGroup;
  isEditing: boolean = false;
  
  constructor(private formBuilder: FormBuilder, private service: ProductService) {
    this.formGroupProduct = formBuilder.group({
      id: [''],
      name: [''],
      function: [''],
      disciplines: [''],
      salary: [''],
      admissionDate: [''],
      telephone: [''],
    })

  }
  ngOnInit(): void {
    this.service.getAllProducts().subscribe({
      next: json => this.professor = json
    });
  }
  save() {
    this.service.save(this.formGroupProduct.value).subscribe({
      next: json => {
        this.professor.push(json);
        this.formGroupProduct.reset();
        this.isEditing = false;
      }
    });
  }

  onClickDelete(product: Professors) {
    this.service.delete(product).subscribe({
      next: () => {
        this.professor = this.professor.filter(p => p.id !== product.id);
      }
    });
  }

  onClickUpdate(product: Professors) {
    this.formGroupProduct.setValue(product);
    this.isEditing = true;
  }
  update() {
    this.service.update(this.formGroupProduct.value).subscribe({
      next: (json: Professors) => {
        let index = this.professor.findIndex(p => p.id == json.id);
        this.professor[index] = json;
        this.formGroupProduct.reset();
        this.isEditing = false;
      }
    });
  }
}
