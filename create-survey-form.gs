// Builds the "First-week paperwork" survey as a Google Form.
// Paste into https://script.google.com, then run createSurvey.
// The links to share and edit the form appear in the Execution log.

function createSurvey() {
  var form = FormApp.create('First-week paperwork: the good, the bad and the chaos');
  form.setDescription(
    'Quick 2-minute survey for a school project: what was the paperwork like ' +
    'when you started a new job? No right answers, just your honest opinion. ' +
    'Please answer by Thursday, November 12.'
  );

  form.addCheckboxItem()
    .setTitle('About you: What kind of jobs have you had? (Pick all that apply)')
    .setChoiceValues([
      'Restaurant or fast food',
      'Store or retail',
      'Campus job',
      'Office job',
      'Babysitting, lifeguarding or summer job'
    ])
    .showOtherOption(true)
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('1. Think back to your first week at a job. How did the paperwork feel?')
    .setChoiceValues(['😎 A breeze', '🙂 Fine, no big deal', '😩 Annoying', '🤯 Total chaos'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('2. How many times did someone have to remind you to turn in a form?')
    .setChoiceValues(["Zero, I'm a legend", 'Once', '2–3 times', 'I lost count'])
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle("3. Hot take: what's the worst part of new-job paperwork?")
    .setChoiceValues([
      'Too many forms',
      'Not knowing what\'s due when',
      'Typing the same info over and over',
      'Nobody could tell me what was still missing',
      'Honestly, it was fine'
    ])
    .setRequired(true);

  form.addParagraphTextItem()
    .setTitle('4. Has a late or missing form ever caused a problem for you or someone you know? ' +
              '(Late first paycheck, couldn\'t start your shift, had to redo a form...) Tell the story!')
    .setRequired(false);

  form.addScaleItem()
    .setTitle('5. If an app showed exactly which forms are still missing and when each one is due, ' +
              'how useful would that be?')
    .setBounds(1, 5)
    .setLabels('Nah, not needed', 'Where was this my whole life?')
    .setRequired(true);

  Logger.log('Share this link: ' + form.getPublishedUrl());
  Logger.log('Edit the form here: ' + form.getEditUrl());
}
