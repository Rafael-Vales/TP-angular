export interface Device {
  id?: string;
  name: string;
  data?: {
    year?: number;
    price?: number;
    color?: string;
    capacity?: string; 
    cpuModel?: string;
    hardDiskSize?: string;
  };
}