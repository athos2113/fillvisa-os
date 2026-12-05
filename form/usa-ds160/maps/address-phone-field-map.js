/* DS-160 address-phone: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
...['addressLine1','city','country','primaryPhone','primaryEmail'].map(id=>r(id,'Please complete this address or contact field.')),
...[['stateProvince','stateProvinceNA'],['zipCode','zipCodeNA'],['secondaryPhone','secondaryPhoneNA'],['workPhone','workPhoneNA']].map(([id,toggle])=>e(id,toggle,"Complete this field or select 'Does not apply'.")),
c('mailingYes','mailingNo','Please select if your Mailing Address is the same as your Home Address.'),
...['mailingLine1','mailingCity','mailingCountry'].map(id=>r(id,'Please complete your mailing address.',()=>yes('mailingNo'))),
...[['mailingState','mailingStateNA'],['mailingZip','mailingZipNA']].map(([id,toggle])=>e(id,toggle,"Complete this mailing address field or select 'Does not apply'.",()=>yes('mailingNo'))),
c('usedOtherEmailYes','usedOtherEmailNo',"Please indicate if you've used other email addresses in the last 5 years."),
r('additionalEmail','Additional Email Address is required.',()=>yes('usedOtherEmailYes')),
rule(['socialPlatform'],()=>!!v('socialPlatform') && v('socialPlatform')!=='SONE','Social Media Platform is required.'),
r('socialIdentifier','Social Media Identifier is required.',()=>!!v('socialPlatform') && !['NONE','SONE'].includes(v('socialPlatform'))),
c('otherPlatformYes','otherPlatformNo','Please indicate if you used any other content-sharing platforms.'),
...['additionalPlatform','additionalHandle'].map(id=>r(id,'Please complete the additional social media platform and handle.',()=>yes('otherPlatformYes')))
  ];
})();
