/* DS-160 companion: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
c('travelCompanionsYes','travelCompanionsNo','Travel Companion selection (Yes/No)'),
c('groupTravelYes','groupTravelNo','Group Travel selection (Yes/No)',()=>yes('travelCompanionsYes')),
r('groupName','Group Name',()=>yes('travelCompanionsYes') && yes('groupTravelYes')),
...['companionSurname','companionGivenName','companionRelationship'].map(id=>r(id,'Please complete the companion information.',()=>yes('travelCompanionsYes') && yes('groupTravelNo')))
  ];
})();
