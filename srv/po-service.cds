using db from '../db/schema';

service POService @(path: '/po') {
  entity purchase_requisition as projection on db.purchase_requisition;
  entity purchase_requisition_line as projection on db.purchase_requisition_line;
}
