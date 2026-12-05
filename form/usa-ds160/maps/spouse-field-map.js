/* DS-160 spouse: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
r('marital_status','Please select your marital status.'),
...['','_deceased','_divorced'].flatMap(s=>{
 const active=()=>s==='' ? ['M','C','P','L'].includes(v('marital_status')) : v('marital_status')===(s==='_deceased'?'W':'D');
 return [...['spouseSurname','spouseGivenName','spouseNationality','spouseBirthCountry'].map(id=>r(id+s,'Please complete the spouse or partner information.',active)),
 d(['spouseDobDay'+s,'spouseDobMonth'+s,'spouseDobYear'+s],'Enter a complete date of birth with a four-digit year.',active,true),
 e('spouseBirthCity'+s,'spouseBirthCityUnknown'+s,"Enter the birth city or mark 'Do not know'.",active)];
}),
r('spouseAddressSelect',"Please select your spouse's/partner's address.",()=>['M','C','P','L'].includes(v('marital_status'))),
...['spouseAddrLine1','spouseAddrCity','spouseAddrCountry'].map(id=>r(id,'Please complete the spouse or partner address.',()=>['M','C','P','L'].includes(v('marital_status')) && v('spouseAddressSelect')==='O')),
...[['spouseAddrState','spouseAddrStateNA'],['spouseAddrZip','spouseAddrZipNA']].map(([id,toggle])=>e(id,toggle,"Complete this address field or select 'Does not apply'.",()=>['M','C','P','L'].includes(v('marital_status')) && v('spouseAddressSelect')==='O')),
rule(['spouseNumber_divorced'],()=>/^\d+$/.test(v('spouseNumber_divorced')) && Number(v('spouseNumber_divorced'))>=1,'Number of Previous Spouses is required.',()=>v('marital_status')==='D'),
...['started','ended'].map(s=>d(['marriageDay_'+s,'marriageMonth_'+s,'marriageYear_'+s],'Enter the complete marriage date with a four-digit year.',()=>v('marital_status')==='D',true)),
...['marriage_ended_explain','marriage_ended_nationality'].map(id=>r(id,'Please complete the marriage termination information.',()=>v('marital_status')==='D')),
r('other_spouse_explain','Please explain your marital status.',()=>v('marital_status')==='O')
  ];
})();
