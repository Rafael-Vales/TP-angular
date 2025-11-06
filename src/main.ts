import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { DeviceListComponent } from './app/components/device-list/device-list';


bootstrapApplication(DeviceListComponent, {
  providers: [importProvidersFrom(HttpClientModule, FormsModule)]
}).catch(err => console.error(err));