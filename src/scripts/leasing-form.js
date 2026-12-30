// Same rules, order and messages as MM_validateForm on the old contactusls.html.
const RULES = [
  ['lineofbusiness', 'R'], ['name', 'R'], ['position', 'R'], ['telno', 'RisNum'], ['residence', 'R'], ['cellno', 'RisNum'],
  ['email', 'RisEmail'], ['tradename', 'R'], ['merchandise', 'R'], ['area', 'R'], ['space', 'R'],
];
const form = document.getElementById('contactform');

function check(id, rule) {
  const { value, name } = document.getElementById(id);
  if (value === '') return `${name} is required.`;
  if (rule === 'RisEmail') {
    const at = value.indexOf('@');
    if (at < 1 || at === value.length - 1) return `${name} must contain an e-mail address.`;
  }
  if (rule === 'RisNum' && isNaN(value)) return `${name} must contain a number.`;
  return '';
}

function mark(id, message) {
  const field = document.getElementById(id);
  const note = document.getElementById(`${id}-error`);
  field.toggleAttribute('aria-invalid', Boolean(message));
  if (message) field.setAttribute('aria-invalid', 'true');
  note.textContent = message.replace(/^\S+ is required\.$/, 'Required').replace(/^\S+ must contain an? /, 'Enter a valid ').replace(/\.$/, '');
}

form.addEventListener('submit', (e) => {
  const errors = [];
  for (const [id, rule] of RULES) {
    const message = check(id, rule);
    mark(id, message);
    if (message) errors.push([id, message]);
  }
  if (!errors.length) return;
  e.preventDefault();
  alert(`The following error(s) occurred:\n${errors.map(([, m]) => `- ${m}\n`).join('')}`);
  document.getElementById(errors[0][0]).focus();
});
form.addEventListener('reset', () => RULES.forEach(([id]) => mark(id, '')));
for (const [id, rule] of RULES) {
  const field = document.getElementById(id);
  field.addEventListener('input', () => { if (field.hasAttribute('aria-invalid')) mark(id, check(id, rule)); });
}
