/* DS-160 family: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
...['father','mother'].flatMap(p=>[
 e(p+'Surname',p+'SurnameUnknown',"Please provide the surname or check 'Unknown'."),
 e(p+'GivenName',p+'GivenNameUnknown',"Please provide the given name or check 'Unknown'."),
 rule([p+'DobDay',p+'DobMonth',p+'DobYear',p+'DobUnknown'],()=>yes(p+'DobUnknown') || ['Day','Month','Year'].every(s=>v(p+'Dob'+s)),"Complete the date of birth or check 'Unknown'."),
 c(p+'InUSYes',p+'InUSNo','Please answer whether this parent is in the U.S.'),
 r(p+'Status','Please provide this parent’s U.S. status.',()=>yes(p+'InUSYes'))]),
c('immediateRelativesYes','immediateRelativesNo','Please answer if you have immediate relatives in the U.S.'),
...['immediateRelativeSurname','immediateRelativeGivenName','immediateRelationship','immediateRelativeStatus'].map(id=>r(id,'Please complete the immediate relative information.',()=>yes('immediateRelativesYes'))),
c('otherRelativesYes','otherRelativesNo','Please answer if you have other relatives in the U.S.',()=>yes('immediateRelativesNo'))
  ];
})();
