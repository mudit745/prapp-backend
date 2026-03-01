// Generated from procflowservice/database/migrations - exact table/column match
// All entities @cds.persistence.exists - no DDL generation
namespace db;

@cds.persistence.exists
entity schema_migrations {
  key version      : String(255);
  name             : String(255);
  applied_at       : DateTime;
  checksum         : String(64);
  execution_time_ms : Integer;
}

@cds.persistence.exists
entity tenant {
  key tenant_id       : String(50);
  tenant_name         : String(255);
  domain              : String(255);
  status              : String(20);
  subscription_tier   : String(50);
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  metadata            : LargeString;
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity project {
  key project_id   : String(50);
  tenant_id        : String(50);
  project_name     : String(255);
  start_date       : Date;
  end_date         : Date;
  project_owner    : String(255);
  status           : String(20);
  total_budget     : Decimal(18,2);
  description      : LargeString;
  currency         : String(3);
  created_at       : DateTime;
  updated_at       : DateTime;
  created_by       : String(50);
  updated_by       : String(50);
  ai_metadata      : LargeString;
}

@cds.persistence.exists
entity gl_code {
  key gl_code        : String(50);
  tenant_id          : String(50);
  description       : String(255);
  account_type       : String(20);
  reporting_group    : String(50);
  tax_code           : String(50);
  status             : String(20);
  parent_gl_code     : String(50);
  created_at         : DateTime;
  updated_at         : DateTime;
  created_by         : String(50);
  updated_by         : String(50);
  ai_metadata        : LargeString;
}

@cds.persistence.exists
entity cost_center {
  key cost_center_id  : String(50);
  tenant_id           : String(50);
  cost_center_name    : String(255);
  project_id          : String(50);
  facility            : String(255);
  budget_limit        : Decimal(18,2);
  gl_code_default     : String(50);
  status              : String(20);
  description         : LargeString;
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity facility {
  key facility_id            : String(50);
  tenant_id                  : String(50);
  facility_name              : String(255);
  address                    : LargeString;
  city                       : String(100);
  state                      : String(100);
  country                    : String(100);
  postal_code                : String(20);
  is_default_delivery_point   : Boolean;
  status                     : String(20);
  contact_person             : String(255);
  contact_phone              : String(50);
  contact_email             : String(255);
  created_at                 : DateTime;
  updated_at                 : DateTime;
  created_by                 : String(50);
  updated_by                 : String(50);
  ai_metadata                : LargeString;
}

@cds.persistence.exists
entity facility_cost_center {
  key facility_id            : String(50);
  key cost_center_id          : String(50);
  is_default_delivery_point   : Boolean;
  priority                    : Integer;
  created_at                  : DateTime;
  updated_at                  : DateTime;
  created_by                  : String(50);
  updated_by                  : String(50);
  ai_metadata                 : LargeString;
}

@cds.persistence.exists
entity vendor {
  key vendor_id                 : String(50);
  tenant_id                     : String(50);
  vendor_name                   : String(255);
  tax_registration_number       : String(100);
  address                       : String(500);
  city                          : String(100);
  country                       : String(100);
  contact_person                : String(255);
  contact_email                 : String(255);
  contact_phone                 : String(50);
  currency                      : String(3);
  payment_terms                 : String(100);
  status                        : String(20);
  created_at                    : DateTime;
  updated_at                    : DateTime;
  created_by                    : String(50);
  updated_by                    : String(50);
  ai_metadata                   : LargeString;
}

@cds.persistence.exists
entity product {
  key product_id        : String(50);
  tenant_id             : String(50);
  product_name          : String(255);
  description           : LargeString;
  product_type          : String(50);
  uom                   : String(20);
  vendor_id             : String(50);
  unit_cost             : Decimal(18,2);
  gl_code               : String(50);
  moh_compliance_flag   : Boolean;
  status                : String(20);
  created_at            : DateTime;
  updated_at            : DateTime;
  created_by            : String(50);
  updated_by            : String(50);
  ai_metadata           : LargeString;
}

@cds.persistence.exists
entity employee {
  key employee_id     : String(50);
  tenant_id           : String(50);
  employee_name       : String(255);
  designation         : String(255);
  department          : String(255);
  cost_center_id      : String(50);
  role                : String(50);
  approval_limit      : Decimal(18,2);
  email               : String(255);
  status              : String(20);
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity user_account {
  key user_id      : String(50);
  tenant_id        : String(50);
  employee_id      : String(50);
  google_id        : String(255);
  email            : String(255);
  status           : String(20);
  last_login_at    : DateTime;
  created_at       : DateTime;
  updated_at       : DateTime;
  created_by       : String(50);
  updated_by       : String(50);
  ai_metadata      : LargeString;
}

@cds.persistence.exists
entity role {
  key role_id      : String(50);
  tenant_id        : String(50);
  role_name        : String(100);
  description      : LargeString;
  status           : String(20);
  created_at       : DateTime;
  updated_at       : DateTime;
  created_by       : String(50);
  updated_by       : String(50);
  ai_metadata      : LargeString;
}

@cds.persistence.exists
entity permission {
  key permission_id   : String(50);
  permission_name     : String(255);
  resource            : String(100);
  action              : String(100);
  description         : LargeString;
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity role_permission {
  key role_id         : String(50);
  key permission_id    : String(50);
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity user_role_assignment {
  key assignment_id   : Integer;
  user_id             : String(50);
  role_id             : String(50);
  cost_center_id      : String(50);
  assigned_at         : DateTime;
  assigned_by         : String(50);
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity approval_group {
  key approval_group_id : String(50);
  tenant_id             : String(50);
  group_name            : String(255);
  description           : LargeString;
  approval_type         : String(50);
  status                : String(20);
  created_at            : DateTime;
  updated_at            : DateTime;
  created_by            : String(50);
  updated_by            : String(50);
  metadata              : LargeString;
}

@cds.persistence.exists
entity approval_group_member {
  key member_id          : String(50);
  approval_group_id      : String(50);
  employee_id            : String(50);
  sequence_order         : Integer;
  approval_limit         : Decimal(18,2);
  is_required            : Boolean;
  can_delegate           : Boolean;
  status                 : String(20);
  created_at             : DateTime;
  updated_at             : DateTime;
  created_by             : String(50);
  updated_by             : String(50);
  metadata               : LargeString;
}

@cds.persistence.exists
entity budget {
  key budget_id          : String(50);
  tenant_id              : String(50);
  project_id             : String(50);
  cost_center_id         : String(50);
  gl_code                : String(50);
  fiscal_year            : Integer;
  allocated_budget       : Decimal(18,2);
  consumed_budget        : Decimal(18,2);
  remaining_budget       : Decimal(18,2);
  status                 : String(20);
  created_at             : DateTime;
  updated_at             : DateTime;
  created_by             : String(50);
  updated_by             : String(50);
  ai_metadata            : LargeString;
}

@cds.persistence.exists
entity pr_header_fields {
  key field_id           : Integer;
  field_name             : String(100);
  field_label            : String(255);
  description            : LargeString;
  formatting_type        : String(50);
  data_type              : String(50);
  is_required            : Boolean;
  is_readonly            : Boolean;
  default_value          : LargeString;
  validation_rules       : LargeString;
  display_order          : Integer;
  category_name          : String(100);
  ui_config              : LargeString;
  status                 : String(20);
  created_at             : DateTime;
  updated_at             : DateTime;
  created_by             : String(50);
  updated_by             : String(50);
  ai_metadata            : LargeString;
}

@cds.persistence.exists
entity pr_line_item_fields {
  key field_id           : Integer;
  field_name             : String(100);
  field_label            : String(255);
  description            : LargeString;
  formatting_type        : String(50);
  data_type              : String(50);
  is_required            : Boolean;
  is_readonly            : Boolean;
  default_value          : LargeString;
  validation_rules       : LargeString;
  display_order          : Integer;
  category_name          : String(100);
  ui_config              : LargeString;
  status                 : String(20);
  created_at             : DateTime;
  updated_at             : DateTime;
  created_by             : String(50);
  updated_by             : String(50);
  ai_metadata            : LargeString;
}

@cds.persistence.exists
entity purchase_requisition {
  key pr_id                  : String(50);
  pr_number                   : String(50);
  request_number              : String(50);
  tenant_id                   : String(50);
  requester_id                : String(50);
  cost_center_id              : String(50);
  project_id                  : String(50);
  vendor_id                   : String(50);
  facility_id                 : String(50);
  status                      : String(50);
  priority                    : String(20);
  total_amount                : Decimal(18,2);
  currency                    : String(3);
  header_data                 : LargeString;
  justification               : LargeString;
  expected_delivery_date      : Date;
  submitted_at                : DateTime;
  approved_at                 : DateTime;
  rejected_at                 : DateTime;
  rejection_reason           : LargeString;
  company                     : String(100);
  pr_type                     : String(50);
  request_type                : String(50);
  document_type               : String(50);
  pr_date                     : Date;
  request_date                : Date;
  approval_group_role         : String(100);
  required_date               : Date;
  quotation_ref               : String(255);
  vendor_phone                : String(50);
  vendor_email                : String(255);
  vendor_contact_name         : String(255);
  billing_currency            : String(3);
  local_currency              : String(3);
  budget_id                   : String(50);
  message_to_vendor           : LargeString;
  remarks                     : LargeString;
  po_number                   : String(50);
  created_at                  : DateTime;
  updated_at                  : DateTime;
  created_by                  : String(50);
  updated_by                  : String(50);
  ai_metadata                 : LargeString;
}

@cds.persistence.exists
entity purchase_requisition_line {
  key line_id         : Integer;
  pr_id               : String(50);
  line_number         : Integer;
  line_data           : LargeString;
  product_id          : String(50);
  quantity            : Decimal(18,2);
  unit_price          : Decimal(18,2);
  line_amount         : Decimal(18,2);
  gl_code             : String(50);
  description         : LargeString;
  unit_of_measure     : String(20);
  item_id             : String(50);
  category            : String(100);
  ref_detail          : String(255);
  foc                 : Boolean;
  item_remark         : LargeString;
  created_at          : DateTime;
  updated_at          : DateTime;
  created_by          : String(50);
  updated_by          : String(50);
  ai_metadata         : LargeString;
}

@cds.persistence.exists
entity invoice_header {
  key invoice_id        : String(50);
  invoice_number        : String(50);
  invoice_date          : Date;
  posting_date          : Date;
  company_code          : String(50);
  currency              : String(3);
  patient_id            : String(50);
  insurance_provider    : String(255);
  net_amount            : Decimal(18,2);
  tax_amount            : Decimal(18,2);
  gross_amount          : Decimal(18,2);
  pr_id                 : String(50);
  vendor_id             : String(50);
  tenant_id             : String(50);
  status                : String(50);
  submitted_at          : DateTime;
  approved_at           : DateTime;
  rejected_at           : DateTime;
  rejection_reason      : LargeString;
  header_data           : LargeString;
  description           : LargeString;
  is_exception          : Boolean;
  sap_error_code        : String(100);
  sap_error_message     : LargeString;
  exception_log         : LargeString;
  created_at            : DateTime;
  updated_at            : DateTime;
  created_by            : String(50);
  updated_by            : String(50);
  ai_metadata           : LargeString;
}

@cds.persistence.exists
entity invoice_line_item {
  key line_id           : Integer;
  invoice_id            : String(50);
  line_item_number      : String(20);
  pr_id                 : String(50);
  pr_line_id            : Integer;
  pr_line_number        : Integer;
  service_code          : String(50);
  material_code         : String(50);
  description           : LargeString;
  quantity              : Decimal(18,2);
  unit_price            : Decimal(18,2);
  net_line_amount       : Decimal(18,2);
  diagnosis_code        : String(50);
  batch_number          : String(100);
  line_data             : LargeString;
  created_at            : DateTime;
  updated_at            : DateTime;
  created_by            : String(50);
  updated_by            : String(50);
  ai_metadata           : LargeString;
}

@cds.persistence.exists
entity goods_receipt {
  key gr_id          : UUID;
  pr_id              : String(50);
  invoice_id         : String(50);
  po_number          : String(50);
  status             : String(20);
  requester_id       : String(50);
  created_at         : DateTime;
  updated_at         : DateTime;
  confirmed_at       : DateTime;
  confirmed_by       : String(50);
}

@cds.persistence.exists
entity document {
  key document_id      : UUID;
  pr_id                : String(50);
  invoice_id           : String(50);
  document_name        : String(255);
  document_type        : String(100);
  file_name            : String(255);
  file_size            : Integer;
  mime_type            : String(100);
  storage_path         : LargeString;
  storage_url          : LargeString;
  uploaded_by          : String(50);
  uploaded_by_name     : String(255);
  source               : String(50);
  description          : LargeString;
  status               : String(20);
  tenant_id            : String(50);
  created_at           : DateTime;
  updated_at           : DateTime;
  created_by           : String(50);
  updated_by           : String(50);
}

@cds.persistence.exists
entity business_rule {
  key id              : UUID;
  rule_name           : String(255);
  category            : String(100);
  conditions          : LargeString;
  duplicate_check     : Boolean;
  action              : String(100);
  notifications       : LargeString;
  message             : LargeString;
  prepared_sql       : String(500);
  last_updated       : DateTime;
  is_active           : Boolean;
  created_at          : DateTime;
  updated_at          : DateTime;
}

@cds.persistence.exists
entity workflow_rule {
  key id               : String(50);
  tenant_id            : String(50);
  name                 : String(255);
  description          : LargeString;
  condition            : LargeString;
  workflow_sequence    : LargeString;
  status               : String(20);
  last_modified        : Date;
  created_at           : DateTime;
  updated_at           : DateTime;
  created_by           : String(50);
  updated_by           : String(50);
  metadata             : LargeString;
}

@cds.persistence.exists
entity audit_logs {
  key audit_logs_id   : UUID;
  table_name         : String(200);
  record_id          : String(100);
  operation_type     : String(100);
  field_name         : String(200);
  old_value          : String(1000);
  new_value          : String(1000);
  error              : String(1000);
  status             : String(100);
  ip_address         : String(45);
  user_agent         : String(500);
  created_at         : DateTime;
  created_by         : String(100);
  ref_pr_id          : String(100);
}

@cds.persistence.exists
entity process_tracking {
  key id             : UUID;
  ref_pr_id          : String(100);
  ref_gr_id          : String(50);
  process_step       : String(100);
  process_status     : String(50);
  start_date         : DateTime;
  end_date           : DateTime;
  processed_by       : String(50);
  process_notes      : String(500);
  retry_count        : Integer;
  error_message      : String(1000);
  step               : Integer;
  created_at         : DateTime;
  updated_at         : DateTime;
  created_by         : String(100);
  updated_by         : String(100);
}

@cds.persistence.exists
entity email_templates {
  key id             : UUID;
  template_name      : String(255);
  subject_line       : String(500);
  email_body         : LargeString;
  template_type      : String(50);
  is_active          : Boolean;
  created_at         : DateTime;
  updated_at         : DateTime;
}

@cds.persistence.exists
entity pr_settings {
  key id             : UUID;
  setting_key        : String(100);
  setting_value      : LargeString;
  setting_type       : String(50);
  description        : LargeString;
  category           : String(100);
  created_at         : DateTime;
  updated_at         : DateTime;
  created_by         : String(50);
  updated_by         : String(50);
}

@cds.persistence.exists
entity access_log {
  key log_id         : String(50);
  tenant_id          : String(50);
  user_id            : String(50);
  action             : String(255);
  system             : String(100);
  ip_address         : String(45);
  user_agent         : LargeString;
  timestamp          : DateTime;
  metadata           : LargeString;
  created_at         : DateTime;
}

@cds.persistence.exists
entity user_access_review {
  key review_id        : String(50);
  tenant_id            : String(50);
  user_id              : String(50);
  reviewer_id          : String(50);
  review_type          : String(50);
  status               : String(20);
  review_period_start   : Date;
  review_period_end     : Date;
  requested_at         : DateTime;
  reviewed_at          : DateTime;
  next_review_date     : Date;
  findings             : LargeString;
  recommendations      : LargeString;
  compliance_score     : Decimal(5,2);
  created_at           : DateTime;
  updated_at           : DateTime;
  created_by           : String(50);
  updated_by           : String(50);
  metadata             : LargeString;
}

@cds.persistence.exists
entity system_integration {
  key integration_id       : String(50);
  tenant_id                : String(50);
  name                     : String(255);
  type                     : String(50);
  status                    : String(20);
  environment               : String(20);
  endpoint_url              : LargeString;
  api_version               : String(50);
  auth_type                 : String(50);
  auth_config               : LargeString;
  last_sync_at              : DateTime;
  last_success_at           : DateTime;
  last_error_at             : DateTime;
  last_error_message        : LargeString;
  response_time_ms          : Integer;
  sync_frequency_minutes    : Integer;
  is_active                 : Boolean;
  created_at                : DateTime;
  updated_at                : DateTime;
  created_by                : String(50);
  updated_by                : String(50);
  metadata                  : LargeString;
}

@cds.persistence.exists
entity integration_log {
  key log_id             : String(50);
  integration_id         : String(50);
  event_type             : String(50);
  status                  : String(20);
  event_time              : DateTime;
  system                  : String(100);
  event_description       : LargeString;
  records_processed        : Integer;
  records_success         : Integer;
  records_failed          : Integer;
  response_time_ms        : Integer;
  error_message           : LargeString;
  error_code              : String(50);
  metadata                : LargeString;
  created_at              : DateTime;
}

@cds.persistence.exists
entity integration_test_result {
  key test_id           : String(50);
  integration_id        : String(50);
  test_type             : String(50);
  status                 : String(20);
  response_code          : Integer;
  response_time_ms       : Integer;
  test_message          : LargeString;
  error_message          : LargeString;
  tested_at              : DateTime;
  tested_by              : String(50);
  metadata               : LargeString;
}

@cds.persistence.exists
entity integration_validation_rule {
  key rule_id           : String(50);
  integration_id        : String(50);
  rule_name             : String(255);
  rule_type             : String(50);
  field_name            : String(255);
  validation_logic      : LargeString;
  is_enabled            : Boolean;
  error_message         : LargeString;
  created_at            : DateTime;
  updated_at            : DateTime;
  created_by            : String(50);
  updated_by            : String(50);
  metadata              : LargeString;
}

// ---- 002 quotation_request_tables ----
@cds.persistence.exists
entity quotation_request {
  key id                      : UUID;
  request_number              : String(50);
  token                       : String(64);
  requester_id                : String(50);
  tenant_id                   : String(50);
  item_service_name           : String(255);
  specifications              : LargeString;
  quantity                    : Decimal(18,2);
  preferred_brand_model       : String(255);
  attachment_metadata         : LargeString;
  delivery_location           : String(500);
  expected_delivery_date      : Date;
  logistics_notes             : LargeString;
  currency                    : String(3);
  payment_terms               : String(255);
  budget_min                  : Decimal(18,2);
  budget_max                  : Decimal(18,2);
  certifications_required     : LargeString;
  warranty_expectations       : LargeString;
  compliance_notes             : LargeString;
  submission_deadline         : DateTime;
  requestor_contact_details    : LargeString;
  additional_instructions     : LargeString;
  status                      : String(20);
  created_at                  : DateTime;
  updated_at                  : DateTime;
}

@cds.persistence.exists
entity quotation_vendor_submission {
  key id                    : UUID;
  quotation_request_id      : UUID;
  vendor_name               : String(255);
  contact_person            : String(255);
  email                     : String(255);
  phone                     : String(100);
  price_quote               : Decimal(18,2);
  currency                  : String(3);
  delivery_timeline          : LargeString;
  payment_terms              : LargeString;
  comments                   : LargeString;
  document_file_name         : String(255);
  document_storage_path      : LargeString;
  document_storage_url       : LargeString;
  status                    : String(20);
  created_at                : DateTime;
  updated_at                : DateTime;
}

// ---- 003 quotation_ai_evaluation ----
@cds.persistence.exists
entity quotation_submission_analysis {
  key id                              : UUID;
  quotation_vendor_submission_id      : UUID;
  quotation_request_id                : UUID;
  parsed_data                          : LargeString;
  raw_extract_text                     : LargeString;
  model_used                           : String(100);
  analyzed_at                          : DateTime;
  created_at                          : DateTime;
  updated_at                          : DateTime;
}

@cds.persistence.exists
entity quotation_submission_scores {
  key id                              : UUID;
  quotation_vendor_submission_id      : UUID;
  quotation_request_id                : UUID;
  overall_score                       : Decimal(5,2);
  cost_efficiency_score               : Decimal(5,2);
  delivery_reliability_score          : Decimal(5,2);
  business_efficiency_score            : Decimal(5,2);
  risk_score                          : Decimal(5,2);
  pros_cons                           : LargeString;
  recommendation_label                : String(100);
  explanation_text                    : LargeString;
  scored_at                           : DateTime;
  created_at                          : DateTime;
  updated_at                          : DateTime;
}

@cds.persistence.exists
entity quotation_shortlist {
  key id                              : UUID;
  quotation_request_id                : UUID;
  quotation_vendor_submission_id      : UUID;
  user_id                             : String(100);
  created_at                          : DateTime;
}

@cds.persistence.exists
entity quotation_submission_notes {
  key id                              : UUID;
  quotation_vendor_submission_id      : UUID;
  user_id                             : String(100);
  note_text                           : LargeString;
  created_at                          : DateTime;
  updated_at                          : DateTime;
}

@cds.persistence.exists
entity quotation_request_selection {
  key id                              : UUID;
  quotation_request_id                : UUID;
  quotation_vendor_submission_id      : UUID;
  selected_by                         : String(100);
  selection_notes                      : LargeString;
  selected_at                         : DateTime;
}
