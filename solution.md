# The solution

## In one sentence
A phone app that shows the HR manager, on one screen, which new hires still have
missing forms and which form is due soonest.

## What someone does with it
1. The HR manager opens the app on their phone.
2. The home screen lists every new hire, with the most urgent at the top. A red
   dot means a form is due today or late, yellow means due in the next 2 days,
   and green means all done.
3. They tap the person at the top to see which forms are missing and when each
   is due.
4. They tap **Remind** to send that person a text listing what's still missing.
5. When the form comes in, they tap the checkbox next to it. The person moves
   down the list, and turns green once everything is in.
6. To add someone new, they tap **+**, type a name, phone number and start date,
   and the app fills in the forms and due dates.

## The screens
**1. Home: "Who's missing what"**
- Shows each new hire's name, a colored dot, how many forms are missing, and the
  next due date ("I-9 due tomorrow"). Sorted most urgent first.
- Tap a person: opens their checklist (screen 2).
- Tap **+**: opens Add new hire (screen 3).

**2. Checklist: one person**
- Shows their start date and each form with its due date: I-9, W-4 tax form,
  direct deposit, policy sign-off, health insurance.
- Tap a checkbox: marks that form as turned in. Tap again to undo.
- Tap **Remind**: opens a text message to the person, already written:
  "Hi Sam, you still need to turn in: I-9 (due Wed), W-4 (due Fri)." They just
  hit send.
- Tap **Back**: returns to Home.

**3. Add new hire**
- Shows three boxes: name, phone number, start date.
- Tap **Save**: adds the person to Home with all five forms and their due dates
  filled in.
- Tap **Cancel**: goes back to Home without saving.

## What it does not do
- **Store the forms themselves.** No scanning or uploading. It only tracks
  whether each form is turned in.
- **E-signatures.** People still sign forms the way the company does now.
- **Connect to payroll or HR software.** Everything is typed in the app.
- **Check if a form is filled out correctly.** HR still reviews each one.
- **Let new hires log in.** Only the HR manager uses it. New hires just get a
  text.
- **Send reminders automatically.** The manager decides when to remind someone.

## Where the information comes from
**The HR manager types in:** each new hire's name, phone number and start date,
and taps a checkbox when a form comes in.

**The app already knows:** the five forms every new hire needs, and the due-date
rules for each one:
- I-9 part 1: by the first day of work
- I-9 part 2: within 3 business days of starting
- W-4 tax form and direct deposit: before the first payday (the company sets the
  pay schedule once)
- Policy sign-off: by the end of the first week
- Health insurance: within 30 days of starting (the company can change this
  number once)
