// Personal preferences: reveal Thenmozhi's answer without scoring the visitor.
const preferences = [
  ['Coffee or tea?', ['Coffee', 'Tea'], 'Coffee ☕'],
  ['Morning or night?', ['Morning', 'Night'], 'Night 🌙'],
  ['Mountains or beach?', ['Mountains', 'Beach'], 'Mountains ⛰️'],
  ['Planning or spontaneous?', ['Planning', 'Spontaneous', 'Both'], 'A little bit of both.'],
  ['Movies or series?', ['Movies', 'Series', 'Both'], 'Both!']
];
const preferenceHost = document.querySelector('#preference-game');
preferences.forEach(([question, choices, answer], index) => {
  const group = document.createElement('fieldset');
  const legend = document.createElement('legend');
  legend.textContent = question;
  group.append(legend);
  const result = document.createElement('p');
  result.id = `preference-result-${index}`;
  result.setAttribute('aria-live', 'polite');
  choices.forEach(choice => {
    const button = document.createElement('button');
    button.textContent = choice;
    button.setAttribute('aria-pressed', 'false');
    button.addEventListener('click', () => {
      group.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
      result.textContent = `My pick: ${answer}`;
    });
    group.append(button);
  });
  group.append(result);
  preferenceHost.append(group);
});
