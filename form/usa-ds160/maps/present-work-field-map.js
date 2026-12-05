/* DS-160 present-work: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
r('primaryOccupation','Primary Occupation is required.'),
r('occupationOtherText','Other Occupation (specify) is required.',()=>v('primaryOccupation')==='O'),
...['employerNameEmp','addressLineEmp1','cityEmp','occupationCountry','occupationPhone'].map(id=>r(id,'Please complete your employer or school information.',()=>!!v('primaryOccupation') && !['N','H','RT'].includes(v('primaryOccupation')))),
...[['occupationState','stateNotApplicable'],['occupationPostalCode','postalNotApplicable'],['occupationIncome','incomeNotApplicable']].map(([id,toggle])=>e(id,toggle,"Complete this field or select 'Does not apply'.",()=>!!v('primaryOccupation') && !['N','H','RT'].includes(v('primaryOccupation'))))
  ];
})();
