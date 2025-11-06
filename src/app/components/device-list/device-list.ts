import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DeviceService } from '../../services/device.service';
import { Device } from '../../models/device.model';

@Component({
  selector: 'app-device-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './device-list.component.html',
  styleUrls: ['./device-list.component.css']
})
export class DeviceListComponent implements OnInit {

  devices: Device[] = [];
  selectedDevice?: Device;
  newDevice: Device = { name: '', data: { year: 0, price: 0, color: '' } };

  constructor(private deviceService: DeviceService) {}

  ngOnInit(): void {
    this.loadDevices();
  }

  loadDevices(): void {
    this.deviceService.getAll().subscribe({
      next: (data) => this.devices = data,
      error: (err) => console.error('Error al cargar dispositivos', err)
    });
  }

  selectDevice(device: Device): void {
    this.selectedDevice = { ...device };
  }

  addDevice(): void {
  this.deviceService.add(this.newDevice).subscribe((createdDevice) => {
    this.devices.push(createdDevice); 
    this.newDevice = { name: '', data: {} };
  });
}

  updateDevice(): void {
  if (this.selectedDevice?.id) {
    this.deviceService.update(this.selectedDevice.id, this.selectedDevice)
      .subscribe((updatedDevice) => {

        
        const index = this.devices.findIndex(d => d.id === updatedDevice.id);

        
        if (index !== -1) {
          this.devices[index] = updatedDevice;
        }

      
        this.selectedDevice = undefined;
      });
  }
}

deleteDevice(id: string | undefined): void {
  if (id) {
    this.deviceService.delete(id).subscribe(() => {

      // 1) Filtrar la lista para eliminar el dispositivo borrado
      this.devices = this.devices.filter(device => device.id !== id);

      // 2) Si justo ese era el que estaba siendo editado, cerrar el panel
      if (this.selectedDevice?.id === id) {
        this.selectedDevice = undefined;
      }
    });
  }
}}