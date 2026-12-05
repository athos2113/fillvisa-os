/* DS-160 additional-work: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
c('clanYes','clanNo','Select whether you belong to a clan/tribe.'),
r('clanName','Enter the name of your clan/tribe.',()=>yes('clanYes')),
rule(['language'],()=>getLanguageValues().length>0,'Enter at least one language you speak.'),
c('travelYes','travelNo','Select whether you have recently traveled.'),
rule(['countryVisited'],()=>{const values=getCountryVisitedValues();return values.length>0 && new Set(values).size===values.length;},'Enter at least one recently visited country/region, without duplicates.',()=>yes('travelYes')),
...['org','skills','military','paramilitary'].map(p=>c(p+'Yes',p+'No','Please answer this background question.')),
r('organizationName','Enter the name of the organization.',()=>yes('orgYes')),
r('skillsExplain','Explain your special skills.',()=>yes('skillsYes')),
...['militaryCountry','militaryBranch','militaryRank','militarySpecialty'].map(id=>r(id,'Please complete your military service information.',()=>yes('militaryYes'))),
d(['serviceStartDay','serviceStartMonth','serviceStartYear'],'Enter complete service start date.',()=>yes('militaryYes')),
d(['serviceEndDay','serviceEndMonth','serviceEndYear'],'Enter complete service end date.',()=>yes('militaryYes')),
r('paramilitaryExplain','Explain your paramilitary involvement.',()=>yes('paramilitaryYes'))
  ];
})();
