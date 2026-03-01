using db from '../db/schema';

service ReportsService @(path: '/reports') {
  entity purchase_requisition as projection on db.purchase_requisition;
  entity invoice_header as projection on db.invoice_header;
}
