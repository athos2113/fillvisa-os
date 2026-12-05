/* DS-160 passport: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
r('passportType','Please select Passport Type.'),
r('passportExplain','Please provide explanation for Temporary Passport.',()=>v('passportType')==='T'),
r('passportNumber','Please enter Passport Number.',()=>!!v('passportType') && v('passportType')!=='T'),
e('passportBookNumber','bookNumberDoesNotApply',"Please enter Passport Book Number or select 'Does not apply'."),
...['passportCountry','passportIssuedCity','passportIssuedCountry'].map(id=>r(id,'Please complete your passport country and place of issuance.')),
d(['issueDay','issueMonth','issueYear'],'Please enter full Issuance Date.'),
rule(['expDay','expMonth','expYear','noExpiry'],()=>yes('noExpiry') || ['expDay','expMonth','expYear'].every(id=>v(id)),"Please enter full Expiration Date or select 'No Expiry'."),
c('lostPassportYes','lostPassportNo','Please answer whether you lost a passport.'),
e('lostPassportNumber','lostDoNotKnow',"Please enter Lost Passport Number or select 'Do not know'.",()=>yes('lostPassportYes')),
r('lostPassportCountry','Please select Lost Passport Country.',()=>yes('lostPassportYes')),
r('lostPassportExplanation','Please provide explanation for Lost Passport.',()=>yes('lostPassportYes'))
  ];
})();
