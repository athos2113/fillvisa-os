/* DS-160 personal-1: shared by normal and teaching-mode Submit. */
const fields = (() => {
  const {value:v, checked:yes, required:r, choice:c, exempt:e, date:d, rule} = DS160Map;
  return [
r('surname','Please enter your surname.'),
r('givenName','Please enter your given names.'),
r('gender','Please select your sex.')
  ];
})();
