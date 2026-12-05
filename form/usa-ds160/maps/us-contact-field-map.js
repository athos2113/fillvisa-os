/* DS-160 us-contact: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
r('contactSurname','Surname is required.',()=>!yes('givenNameUnknown')),
r('contactGivenName','Given Name is required.',()=>!yes('givenNameUnknown')),
e('contactOrgName','orgNameUnknown',"Organization Name is required or toggle 'unknown'."),
r('contactRelation','Contact Relationship is required.'),
...['contactAddress1','contactCity','contactState','contactPhone'].map(id=>r(id,'Please complete the U.S. contact address and phone.',()=>!!v('contactRelation'))),
e('contactEmail','contactEmailToggle',"Either Email Address or 'Email Not Available' toggle must be provided.")
  ];
})();
