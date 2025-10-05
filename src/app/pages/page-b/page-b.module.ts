import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { PageBPageRoutingModule } from './page-b-routing.module';
import { PageBPage } from './page-b.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PageBPageRoutingModule
  ],
  declarations: [PageBPage]
})
export class PageBPageModule {}

