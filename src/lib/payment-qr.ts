import { qrcodegen } from "../vendor/qrcodegen";

/** A square QR matrix; consumers must draw a quiet zone of at least four modules. */
export function paymentQrMatrix(payload: string): boolean[][] {
  const qr = qrcodegen.QrCode.encodeText(payload, qrcodegen.QrCode.Ecc.MEDIUM);
  return Array.from({ length: qr.size }, (_, y) =>
    Array.from({ length: qr.size }, (_, x) => qr.getModule(x, y)));
}
