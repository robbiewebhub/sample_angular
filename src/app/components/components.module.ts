import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

import { ShellModule } from '../shell/shell.module';
import { MenuButtonComponent } from './menu-button/menu-button.component';
import { BackButtonComponent } from './back-button/back-button.component';
import { FilterChipComponent } from './filter-chip/filter-chip.component';
import { SearchBarComponent } from './search-bar/search-bar.component';
import { FilterBarComponent } from './filter-bar/filter-bar.component';
import { DesktopFilterBarComponent } from './desktop-filter-bar/desktop-filter-bar.component';
import { PopupImageComponent } from './popup-image/popup-image.component';

@NgModule({
  imports: [CommonModule, FormsModule, ShellModule, IonicModule],
  declarations: [
    MenuButtonComponent,
    BackButtonComponent,
    FilterChipComponent,
    SearchBarComponent,
    FilterBarComponent,
    DesktopFilterBarComponent,
    PopupImageComponent,
  ],
  exports: [
    ShellModule,
    MenuButtonComponent,
    BackButtonComponent,
    FilterChipComponent,
    SearchBarComponent,
    FilterBarComponent,
    DesktopFilterBarComponent,
    PopupImageComponent,
  ],
  entryComponents: [
    PopupImageComponent,
  ],
})
export class ComponentsModule {}
