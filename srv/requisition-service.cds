using db from '../db/schema';

service RequisitionService @(path: '/requisition') {
  entity purchase_requisition as projection on db.purchase_requisition;
  entity purchase_requisition_line as projection on db.purchase_requisition_line;
  entity pr_header_fields as projection on db.pr_header_fields;
  entity pr_line_item_fields as projection on db.pr_line_item_fields;
  entity quotation_request as projection on db.quotation_request;
  entity quotation_vendor_submission as projection on db.quotation_vendor_submission;
  entity quotation_submission_analysis as projection on db.quotation_submission_analysis;
  entity quotation_submission_scores as projection on db.quotation_submission_scores;
  entity quotation_shortlist as projection on db.quotation_shortlist;
  entity quotation_submission_notes as projection on db.quotation_submission_notes;
  entity quotation_request_selection as projection on db.quotation_request_selection;
  entity document as projection on db.document;
}
