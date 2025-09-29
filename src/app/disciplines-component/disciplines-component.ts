import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Discipline } from '../disciplines';
import { DisciplinesService } from '../disciplines-service';

@Component({
  selector: 'app-professors-component',
  standalone: false,
  templateUrl: './disciplines-component.html',
  styleUrl: './disciplines-component.css'
})
export class DisciplinesComponent implements OnInit{

// Removed duplicate onClickUpdate method

  disciplines: Discipline[] = [];
  formGroupProduct: FormGroup;
  isEditing: boolean = false;
  
  constructor(private formBuilder: FormBuilder, private service: DisciplinesService) {
    this.formGroupProduct = formBuilder.group({
      id: [''],
      name: [''],
      professor: [''],
      semester: [''],
      workload: [''],
      turn: ['']
    })

  }

  ngOnInit(): void {
    this.service.getAllProducts().subscribe({
      next: json => this.disciplines = json
    }
    );
  }
  save() {
    this.service.save(this.formGroupProduct.value).subscribe({
      next: json => {
        this.disciplines.push(json);
        this.formGroupProduct.reset();
        this.isEditing = false;
      }
    });
  }

  onClickDelete(product: Discipline) {
    this.service.delete(product).subscribe({
      next: () => {
        this.disciplines = this.disciplines.filter(p => p.id !== product.id);
      }
    });
  }

  onClickUpdate(product: Discipline) {
    this.formGroupProduct.setValue(product);
    this.isEditing = true;
  }
  update() {
    this.service.update(this.formGroupProduct.value).subscribe({
      next: (json: Discipline) => {
        let index = this.disciplines.findIndex(p => p.id == json.id);
        this.disciplines[index] = json;
        this.formGroupProduct.reset();
        this.isEditing = false;
      }
    });
  }
}
