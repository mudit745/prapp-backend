using db from '../db/schema';

service InvoiceService @(path: '/invoice') {
  entity invoice_header as projection on db.invoice_header;
  entity invoice_line_item as projection on db.invoice_line_item;
  entity goods_receipt as projection on db.goods_receipt;
}
