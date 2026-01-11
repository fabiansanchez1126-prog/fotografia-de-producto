
/**
 * PTP (Picture Transfer Protocol) implementation over WebUSB.
 * Nikon Vendor ID: 0x04B0
 * D3200 Product ID: 0x042F
 */

export class PtpService {
  // Fix: Using any for device as USBDevice type is not recognized in this environment
  private device: any | null = null;
  private interfaceNumber: number = 0;
  private endpointIn: number = 0;
  private endpointOut: number = 0;
  private sessionId: number = 0;
  private transactionId: number = 0;

  private static NIKON_VENDOR_ID = 0x04B0;

  // Fix: Use any return type for requestDevice
  async requestDevice(): Promise<any> {
    // Fix: Cast navigator to any to access the experimental usb property
    const device = await (navigator as any).usb.requestDevice({
      filters: [{ vendorId: PtpService.NIKON_VENDOR_ID }]
    });
    this.device = device;
    return device;
  }

  async connect(): Promise<boolean> {
    if (!this.device) return false;

    await this.device.open();
    if (this.device.configuration === null) {
      await this.device.selectConfiguration(1);
    }

    // Find PTP interface
    // Fix: Explicitly type parameter 'i' as any for find callback
    const iface = this.device.configuration?.interfaces.find((i: any) => 
      i.alternates[0].interfaceClass === 6 // Image class
    );

    if (!iface) throw new Error("No se encontró interfaz PTP");
    
    this.interfaceNumber = iface.interfaceNumber;
    await this.device.claimInterface(this.interfaceNumber);

    const endpoints = iface.alternates[0].endpoints;
    // Fix: Explicitly type parameter 'e' as any for find callback
    this.endpointIn = endpoints.find((e: any) => e.direction === 'in')?.endpointNumber || 0;
    this.endpointOut = endpoints.find((e: any) => e.direction === 'out')?.endpointNumber || 0;

    await this.openSession();
    return true;
  }

  private async openSession() {
    this.sessionId = Math.floor(Math.random() * 0xFFFFFFFF);
    this.transactionId = 0;
    
    // PTP OpenSession Container (Length 16, Type 1 Command, Code 0x1002, ID 0, Param1: SessionID)
    const buffer = new ArrayBuffer(16);
    const view = new DataView(buffer);
    view.setUint32(0, 16, true);      // Length
    view.setUint16(4, 1, true);       // Type (Command)
    view.setUint16(6, 0x1002, true);  // Code (OpenSession)
    view.setUint32(8, 0, true);       // TransactionID
    view.setUint32(12, 1, true);      // SessionID

    await this.device!.transferOut(this.endpointOut, buffer);
    const result = await this.device!.transferIn(this.endpointIn, 1024);
    this.transactionId++;
    return result;
  }

  async capture(): Promise<boolean> {
    if (!this.device) return false;

    // InitiateCapture (0x100E)
    const buffer = new ArrayBuffer(16);
    const view = new DataView(buffer);
    view.setUint32(0, 16, true);
    view.setUint16(4, 1, true);
    view.setUint16(6, 0x100E, true);
    view.setUint32(8, this.transactionId++, true);
    view.setUint32(12, 0, true); // StorageID (0 = default)

    await this.device.transferOut(this.endpointOut, buffer);
    // Wait for response and events
    // Note: D3200 sends events when capture is complete
    return true;
  }

  async disconnect() {
    if (this.device) {
      await this.device.close();
      this.device = null;
    }
  }

  isSupported(): boolean {
    // Fix: Access usb property on navigator via type assertion to any
    return !!(navigator as any).usb;
  }
}

export const ptpService = new PtpService();
