/* DS-160 previous-work: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
c('prevEmployedYes','prevEmployedNo','Please indicate whether you were previously employed.'),
...['employerName','employerAddress1','employercity','employerCountry','employerTelephone','employerJob','employerStartDay','employerStartMonth','employerStartYear','employerEndDay','employerEndMonth','employerEndYear','employerDuty'].map(id=>r(id,'Please complete your previous employment information.',()=>yes('prevEmployedYes'))),
...[['employerState','employerStateNA'],['employerZip','employerZipNA'],['superSurname','superSurnameUnknown'],['superGivenname','superGivennameUnknown']].map(([id,toggle])=>e(id,toggle,'Complete this field or select its exemption.',()=>yes('prevEmployedYes'))),
c('schoolYes','schoolNo','Please indicate whether you attended school.'),
...['schoolName','schoolAddress1','schoolCity','schoolCountry','schoolCourse','schoolStartDay','startschoolStartMonth','schoolStartYear','schoolEndDay','schoolEndMonth','schoolEndYear'].map(id=>r(id,'Please complete your previous education information.',()=>yes('schoolYes'))),
...[['schoolState','schoolStateNA'],['schoolZip','schoolZipNA']].map(([id,toggle])=>e(id,toggle,"Complete this field or select 'Does not apply'.",()=>yes('schoolYes')))
  ];
})();
