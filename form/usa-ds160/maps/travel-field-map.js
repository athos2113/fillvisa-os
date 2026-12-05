/* DS-160 travel: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
c('travelYes','travelNo','Travel Plan Selection (Yes/No)'),
...['arrivalTravelDay','arrivalTravelMonth','arrivalTravelYear','arrivalCity','departureTravelDay','departureTravelMonth','departureTravelYear','departureCity'].map(id=>r(id,'Please complete your arrival and departure information.',()=>yes('travelYes'))),
...['arrivalEstimateDay','arrivalEstimateMonth','arrivalEstimateYear','stayLength'].map(id=>r(id,'Please complete your estimated arrival and stay.',()=>yes('travelNo'))),
...['usAddressStreet','usAddressCity','usAddressState'].map(id=>r(id,'Please complete your U.S. stay address.',()=>yes('travelYes') || yes('travelNo')))
  ];
})();
