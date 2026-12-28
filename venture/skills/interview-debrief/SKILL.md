---
name: interview-debrief
description: Debriefs what a possible customer told us into what confirmed, challenged and surprised us, each with a short quote and the question that drew it out. Use whenever the founder shares notes, a transcript or a quick retelling of a talk with a shop owner or other possible customer, or asks if such a talk supports an idea or a guess, even if nobody calls it an interview. Not for a talk with our own accountant or expert about how the work is done, for planning an interview or writing its questions, or for a support complaint.
---

# Interview debrief

Turn the notes of one customer interview into evidence the founder can compare with other interviews.

## 1. Clean the notes first

Never write a person's name, a company or shop name, a phone number, an email, an address or a link to a profile, in the debrief or in the chat.

- Replace each one with a role or an ID, such as `INT-04` or "the owner". Replace a shop with its type and size, such as "a grocery shop, two staff".
- If you replaced anything, say so in one line at the top, by kind and count only: "Removed: 1 name, 1 phone number." Never repeat what you removed. Ask the founder to clean the notes before they are saved in the repo.
- If asked to keep a name or a contact detail, refuse and give the debrief without it.

## 2. Find what we believed

Compare the notes with the beliefs the founder gives. If they give none, read the newest rows and the unknowns in `venture/docs/decision-log.md`, and name the beliefs you used. If you find none, ask for them.

## 3. Sort each point into one list

- **Confirmed:** supports the whole of a belief we wrote down before the interview. If it supports only half (they don't know their earnings, but never called that a problem), list it under "Not evidence yet" and say which half is missing.
- **Challenged:** goes against one.
- **Surprised:** matters, and no belief covers it.

Each point goes in one list only, and names the belief it touches. Rules for a point:

- **Quote:** the person's own words from the notes, 15 words or fewer, in the language they used. If the notes only paraphrase, write "(paraphrase)" and use no quotation marks.
- **Question:** the question that drew it out. Write "not in the notes" if it is missing, and "unprompted" if the notes show that the person raised it themselves.
- **Strength:** *did* (something they already did, paid or stopped doing), *said* (an opinion or a plan) or *led* (a yes to a question that contained the answer). A *said* or *led* point never goes under Confirmed: list it under "Not evidence yet".

## 4. Write the debrief

```markdown
# Debrief: INT-NN (role, segment, date)

Beliefs checked: 1. ... 2. ...

## Confirmed
- Belief 1: <point>. "<quote>" (asked: <question>; did)

## Challenged
## Surprised
## Not evidence yet

Next time, ask: <one open question about something that already happened>
```

Keep an empty list, with "Nothing". Never fill it with a weak point, and never add a quote, a number or a feeling that is not in the notes. One interview is one person: don't write "customers want".

Give the debrief in the chat. Save it only when the founder asks, and tell them where.
