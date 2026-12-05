/* DS-160 previous-usa-travel: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
c('beenToUSYes','beenToUSNo',"Please answer whether you've ever been in the U.S."),
...['arrivalDay','arrivalMonth','arrivalYear','numberStay','unitStay'].map(id=>r(id,'Please complete your previous U.S. visit.',()=>yes('beenToUSYes'))),
c('usLicenseYes','usLicenseNo','Please answer whether you hold a U.S. driver’s license.',()=>yes('beenToUSYes')),
e('licenseNumber','licenseNumberNA','Please provide license number or check N/A',()=>yes('beenToUSYes') && yes('usLicenseYes')),
r('licenseState','License state is required',()=>yes('beenToUSYes') && yes('usLicenseYes')),
c('visaIssuedYes','visaIssuedNo',"Please answer whether you've been issued a U.S. Visa."),
...['visaDay','visaMonth','visaYear'].map(id=>r(id,'Please complete your visa issuance date.',()=>yes('visaIssuedYes'))),
e('visaNumber','visaNumberNA','Please provide visa number or check N/A',()=>yes('visaIssuedYes')),
...['sameVisaType','sameLocation','tenPrinted','visaLost','visaCancelled'].map(p=>c(p+'Yes',p+'No','Please answer this previous-visa question.',()=>yes('visaIssuedYes'))),
r('lostVisaYear','Lost visa year is required',()=>yes('visaIssuedYes') && yes('visaLostYes')),
r('visaLostExplain','Explanation for lost visa is required',()=>yes('visaIssuedYes') && yes('visaLostYes')),
r('visaCancelledExplain','Explanation for cancelled visa is required',()=>yes('visaIssuedYes') && yes('visaCancelledYes')),
...['visaRefused','estaDenied','immigrantPetition'].flatMap(p=>[c(p+'Yes',p+'No','Please answer this immigration-history question.'),r(p+'Explain','Please provide an explanation.',()=>yes(p+'Yes'))])
  ];
})();
