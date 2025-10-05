import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { PageBPage } from './page-b.page';

const routes: Routes = [
  {
    path: '',
    component: PageBPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PageBPageRoutingModule {}
