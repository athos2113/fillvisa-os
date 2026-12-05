/* DS-160 security: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
...["disease", "disorder", "drugs", "arrested", "substances", "prostitution", "laundering", "trafficCommit", "trafficAid", "trafficBenefit", "espionage", "terroristActivity", "terroristSupport", "terroristOrg", "terroristRel", "genocide", "torture", "exViolence", "childSoldier", "religiousFreedom", "populationControls", "transplant", "deportHearing", "failedHearing", "unlawfulPresence", "removedFromCountry", "immigrationFraud", "childCustody", "votingViolation", "renounceExp", "publicSchool"].flatMap(p=>[c(p+'Yes',p+'No','Please answer Yes or No.'), r(p+'Explanation','Please provide an explanation.',()=>yes(p+'Yes'))])
  ];
})();
