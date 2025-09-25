import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home-component/home-component';
import { ProfessorsComponent } from './professors-component/professors-component';
import { DisciplinesComponent } from './disciplines-component/disciplines-component';

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'professors', component: ProfessorsComponent},
  {path: 'disciplines', component: DisciplinesComponent}
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
