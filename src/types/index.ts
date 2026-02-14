export interface Entry {
  id: string;
  billNumber: string;
  partyMobile: string;
  partyName: string;
  date: string;
  maal: string;
  bhavParTone: number;
  address: string;
  mapa: number;
  royaltiNumber: string;
  royaltiTone: number;
  vahanNumber: string;
  bharelVajan: number;
  khaliVajan: number;
  netVajan: number;
  totalAmount: number;
  paymentStatus: 'pending' | 'partial' | 'paid';
  paidAmount: number;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  mobile: string;
  address: string;
  gstNumber?: string;
  createdAt: string;
}

export interface LoadingPass {
  id: string;
  passNumber: string;
  partyName: string;
  partyMobile: string;
  address: string;
  date: string;
  maal: string;
  vahanNumber: string;
  targetTonnage: number;
  actualTonnage: number;
  rate: number;
  totalAmount: number;
  status: 'pending' | 'completed' | 'cancelled';
  notes?: string;
  createdAt: string;
}

export interface MaterialRate {
  id: string;
  materialSize: string; // mm size
  ratePerTon: number;
  royaltyPerTon: number;
  createdAt: string;
  updatedAt: string;
}

export interface FuelEntry {
  id: string;
  slipNumber: string;
  petrolPumpName: string;
  fuelType: 'petrol' | 'diesel';
  totalLiters: number;
  pricePerLiter: number;
  totalAmount: number;
  date: string;
  notes?: string;
  createdAt: string;
}

export interface Worker {
  id: string;
  name: string;
  mobile: string;
  workType: string; // કામનો પ્રકાર
  monthlySalary: number;
  createdAt: string;
}

export interface WorkerAttendance {
  id: string;
  workerId: string;
  workerName: string;
  date: string;
  status: 'present' | 'absent' | 'half-day';
  notes?: string;
  createdAt: string;
}

export interface WorkerAdvance {
  id: string;
  workerId: string;
  workerName: string;
  amount: number;
  date: string;
  notes?: string;
  createdAt: string;
}