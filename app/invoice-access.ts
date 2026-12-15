export function canEditInvoice(role: string): boolean {
  return role === "accountant";
}