/**
 * Builds the IIITH Library student survey (research/13-student-survey.md) as a Google Form.
 * How to use: script.google.com -> New project -> paste this file -> select createLibrarySurvey -> Run.
 * Authorise with your own Google account. The edit and share links appear in View -> Logs (Execution log).
 * The form is anonymous: it does not collect email addresses. Check every question before sharing.
 */
function createLibrarySurvey() {
  var form = FormApp.create('IIITH Library services: student experience survey');
  form.setDescription(
    'We are students doing a course project (PD1.402 Service Design) on how IIITH Library services work for students. ' +
    'This survey is anonymous and voluntary; you can skip any question. We report only overall counts and anonymised comments. ' +
    'It takes about 8 minutes. Please do not write names or roll numbers in your answers.'
  );
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setProgressBar(true);
  form.setConfirmationMessage('Thank you! Your answers help us map how library services work for students.');

  // ---- Consent ----
  var consent = form.addMultipleChoiceItem()
    .setTitle('Do you agree to take part in this anonymous survey?')
    .setRequired(true);

  // ---- Section A ----
  var pageA = form.addPageBreakItem().setTitle('A. About you');
  consent.setChoices([
    consent.createChoice('Yes, I agree', pageA),
    consent.createChoice('No', FormApp.PageNavigationType.SUBMIT)
  ]);
  form.addMultipleChoiceItem().setTitle('A1. Programme')
    .setChoiceValues(['B.Tech / Dual degree', 'M.Tech', 'MS by Research', 'PhD', 'Other', 'Prefer not to say']);
  form.addMultipleChoiceItem().setTitle('A2. Year')
    .setChoiceValues(['1st', '2nd', '3rd', '4th', '5th or later', 'Prefer not to say']);
  form.addMultipleChoiceItem().setTitle('A3. This semester, how often did you go to the library?')
    .setChoiceValues(['Never', '1-2 times', 'About monthly', 'About weekly', 'Several times a week', 'Almost daily']);

  // ---- Section B ----
  form.addPageBreakItem().setTitle('B. How is each library service for you?')
    .setHelpText('For each row, choose the one option that fits best.');
  form.addGridItem().setTitle('Library services')
    .setRows([
      'B1. Library website / FAQ / hours information',
      'B2. Entry: ID, visitor register, property counter for bags',
      'B3. Searching the catalogue (Web OPAC)',
      'B4. Finding a book on the racks using its call number',
      'B5. Asking the reference desk or staff for help',
      'B6. Issuing a book at the counter',
      'B7. Reserving a book on OPAC when it is issued to someone else',
      'B8. Reading room',
      'B9. Study benches/tables in the library near the racks',
      'B10. Library desktop computers',
      'B11. E-journals / databases on campus (IEEE, ACM, Springer, JSTOR...)',
      'B12. E-resources from outside campus using VPN',
      'B13. E-books / e-magazines (e.g. Harvard Business Review via Edzter)',
      'B14. Theses / reference-only books',
      'B15. Photocopy / print service',
      'B16. Requesting the library to buy a book (form or email)',
      'B17. Asking library staff to get a paper you could not access',
      'B18. Returning / renewing books',
      'B19. Paying library fines'
    ])
    .setColumns(["Didn't know it existed", "Knew, haven't used", 'Used, it was hard', 'Used, it was OK', 'Used, it was easy']);
  form.addParagraphTextItem().setTitle('B20. For any service you marked "hard", what happened? (optional)');

  // ---- Section C: resources ----
  form.addPageBreakItem().setTitle('C. Your last real experience')
    .setHelpText('Skip any question that does not apply to you.');
  form.addMultipleChoiceItem()
    .setTitle('C1. The last time you needed something to study from (book, paper, notes, tutorial, code), where did you get it first?')
    .setChoiceValues(['Library books', 'Library e-resources', 'Google / open web', 'GitHub / documentation',
      'Course page / slides', 'Friends or seniors', 'Bought it'])
    .showOtherOption(true);
  var c2 = form.addMultipleChoiceItem()
    .setTitle("C2. Have you ever needed a book or paper the library didn't have, or that you couldn't access?");

  var pageC2 = form.addPageBreakItem().setTitle('C2. About your request');
  form.addMultipleChoiceItem().setTitle('C2a. Did you hear back from the library?')
    .setChoiceValues(['Yes', 'No', 'Still waiting']);
  form.addMultipleChoiceItem().setTitle('C2b. How long until you could actually use it?')
    .setChoiceValues(['Under 1 week', '1-2 weeks', '2-4 weeks', 'More than 4 weeks', 'Never got it', "Don't remember"]);
  form.addMultipleChoiceItem().setTitle('C2c. Were you told when it was ready?')
    .setChoiceValues(['Yes', 'No', 'I checked myself']);

  var pageC3 = form.addPageBreakItem().setTitle('C. Digital access, seats and study');
  c2.setChoices([
    c2.createChoice('Never', pageC3),
    c2.createChoice('Yes, I requested it from the library', pageC2),
    c2.createChoice('Yes, I found it elsewhere', pageC3),
    c2.createChoice('Yes, I gave up', pageC3),
    c2.createChoice("Yes, I didn't know I could ask the library", pageC3)
  ]);

  form.addMultipleChoiceItem().setTitle('C3. Have you tried to use a library e-resource from outside campus?')
    .setChoiceValues(['Never needed', "Didn't know it was possible", 'Tried, it worked', 'Tried, VPN/login problem', 'Tried, gave up']);
  form.addMultipleChoiceItem().setTitle("C3a. If something didn't work, who would you ask?")
    .setChoiceValues(['Library staff', 'IT', 'Friends', 'Nobody', "Don't know"]);
  form.addMultipleChoiceItem().setTitle('C4. In the last exam period, did you ever not find a seat in the library when you wanted one?')
    .setChoiceValues(['I did not go', 'Always found one', 'Sometimes not', 'Often not']);
  form.addMultipleChoiceItem().setTitle('C4a. When that happened, what did you do?')
    .setChoiceValues(['Waited', 'Went to another place on campus', 'Went back to hostel',
      "Sat at a seat with someone's belongings", 'Gave up'])
    .showOtherOption(true);
  form.addMultipleChoiceItem().setTitle('C4b. When you step away from your library seat for a while, what do you usually do?')
    .setChoiceValues(['Take everything', 'Leave some items', 'Leave everything', 'Never step away', 'Prefer not to say']);
  form.addMultipleChoiceItem().setTitle('C4c. About how long are you usually away?')
    .setChoiceValues(['Under 15 min', '15-60 min', '1-3 hours', 'More than 3 hours', 'Prefer not to say']);
  form.addMultipleChoiceItem().setTitle('C5. Where did you do your last group study?')
    .setChoiceValues(['Library reading room', 'Library study area', 'Workspace outside the library',
      'Vindhya / Nilgiri rooms', 'Hostel', "I don't do group study"])
    .showOtherOption(true);
  form.addMultipleChoiceItem().setTitle('C5a. Did you face any problem with space or noise for group study?')
    .setChoiceValues(['No', 'Yes']);
  form.addParagraphTextItem().setTitle('C5b. If yes, what happened? (optional)');
  form.addMultipleChoiceItem().setTitle('C6. In the last month, did noise disturb you inside the library?')
    .setChoiceValues(['Never', 'Rarely', 'Sometimes', 'Often', 'Not applicable']);
  form.addCheckboxItem().setTitle("C7. How did you learn the library's rules? (tick all that apply)")
    .setChoiceValues(['Orientation', 'Website / FAQ', 'Brochure', 'Signs in the library', 'Friends / seniors',
      'Staff told me when I did something wrong', 'Never really learnt']);
  form.addMultipleChoiceItem().setTitle('C7a. Until when do you think the reading room is open?')
    .setChoiceValues(['24 hours', 'Till 3 AM', 'Till midnight', 'Till 8 PM', "Don't know"]);
  form.addMultipleChoiceItem().setTitle('C7b. Have you ever been surprised by a library rule (hours, bags, personal books, fines)?')
    .setChoiceValues(['No', 'Yes']);
  form.addParagraphTextItem().setTitle('C7c. If yes, which rule? (optional)');

  // ---- Section D ----
  form.addPageBreakItem().setTitle('D. In your own words (optional)');
  form.addParagraphTextItem().setTitle('D1. Describe one time the library did not work for you. What happened, and what did you do next?');
  form.addParagraphTextItem().setTitle('D2. What one change would make the library more useful to you?');
  form.addParagraphTextItem().setTitle('D3. Is there anything the library does very well that should not change?');

  // ---- Section E ----
  form.addPageBreakItem().setTitle('E. Thank you')
    .setHelpText('If you are willing to talk to us for 10 minutes, use this separate form (not connected to your answers): ' +
      '[PASTE RECONTACT FORM LINK HERE]');

  Logger.log('Edit link: ' + form.getEditUrl());
  Logger.log('Share link: ' + form.getPublishedUrl());
}
