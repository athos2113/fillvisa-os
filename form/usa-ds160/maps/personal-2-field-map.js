/* DS-160 personal-2: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
r('nationality','Please select your nationality.'),
c('otherNationalityYes','otherNationalityNo','Please answer whether you hold another nationality.'),
r('otherNationality','Please select your other nationality.',()=>yes('otherNationalityYes')),
c('otherPassportYes','otherPassportNo','Please answer whether you hold a passport for your other nationality.',()=>yes('otherNationalityYes')),
r('otherPassportNumber','Please enter your other passport number.',()=>yes('otherNationalityYes') && yes('otherPassportYes')),
c('permYes','permNo','Please answer whether you are a permanent resident elsewhere.'),
r('permResidentCountry','Please select your country of permanent residence.',()=>yes('permYes')),
e('nationalId','nationalIdNA','Enter your national ID or select Does not apply.'),
rule(['ssn1','ssn2','ssn3','ssnNA'],()=>yes('ssnNA') || ['ssn1','ssn2','ssn3'].every(id=>v(id)),'Enter your complete SSN or select Does not apply.'),
e('taxId','taxIdNA','Enter your tax ID or select Does not apply.')
  ];
})();
