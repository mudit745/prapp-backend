using db from '../db/schema';

service MasterDataService @(path: '/masterdata') {
  entity tenant as projection on db.tenant;
  entity project as projection on db.project;
  entity cost_center as projection on db.cost_center;
  entity facility as projection on db.facility;
  entity vendor as projection on db.vendor;
  entity product as projection on db.product;
  entity employee as projection on db.employee;
  entity gl_code as projection on db.gl_code;
  entity budget as projection on db.budget;
}
