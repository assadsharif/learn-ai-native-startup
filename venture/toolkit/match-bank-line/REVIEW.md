# REVIEW: match.ts

## 1. Kya code sirf wahi karta hai jo spec kehti hai?

Nahi, mostly rules follow karta hai. Rules 4, 5 aur 6 ke mutabiq multiple matches par `ambiguous` aur different currency par `currency_mismatch` deta hai. Lekin input validation aur date handling mein kuch gaps hain.

## 2. Kya Claude ne koi test badla?

Mere diye gaye GitHub Desktop status ke mutabiq Claude ne tests ya spec change nahi ki. 21/21 tests pass hain. GitHub Desktop ke Changes mein `match.test.ts` verify karna zaroori hai.

## 3. Kya spec ki koi baat bina test ke hai?

Haan, invalid currency, direction, missing fields, invalid date formats aur bohat bari transaction lists ke tests nazar nahi aate. Reference normalization aur date boundary ke additional edge cases bhi test hone chahiye.

## 4. Khali input, ghalat type ya bohat bari list par kya hoga?

`checkInput` sirf `amount` aur `date` check karta hai. Currency, direction, reference, ID aur input types ki complete validation nahi karta. Khali list `no_match` degi, jabke bohat bari list par performance slow ho sakti hai.

## 5. Kya koi line hai jo samjha nahi sakta?

Line 46 mein `Date.parse()` aur `Math.abs()` date difference calculate karte hain. Line 67 mein `toISOString()` check karta hai ke date asal mein valid hai. In dono lines ki working mujhe mazeed samajhni hai.

## Meri pakri hui ghalti

Meri review ki asli ghalti yeh thi ke code mein currency, direction aur reference ki proper validation nahi thi. Invalid direction `no_match` de sakti thi, missing currency `currency_mismatch` de sakti thi, aur null reference function ko crash kar sakta tha. Financial records mein is se incorrect matching aur missed transactions ka risk tha.

Dukaan ke malik ka nuqsan: bank transactions galat classify ya miss ho sakti hain. Malik ko records dobara check karne padenge, aur reconciliation par bharosa kam ho sakta hai.

## Mera pehla jawab, jo ghalti nahi nikla

Line 46 mein `Date.parse()` invalid date format, jaise `2026-02-30`, ko normalize kar sakta hai. Agar invalid date validation se bach jaye to ghalat transaction match ho sakti hai. Is se dukaan ke malik ke financial records aur bank reconciliation mein ghalti aa sakti hai.

Claude's check: `Date.parse` does turn 30 February into 2 March, but `checkInput` refuses the date first (case 14), so this can't happen.

## Claude's own review, after mine

Asad's answer 4 found that `checkInput` didn't check currency, direction and reference. Claude then ran the code and found the three results listed above. The rest came from Claude's review:

| Finding | Asad's decision |
| --- | --- |
| `pkr` and `PKR` counted as different currencies | Fixed: case 16 |
| A single candidate with no reference was `matched`, which can hide a forgotten payment of the same amount | Fixed: `needs_confirmation`, case 15 |
| One bad recorded transaction stops the whole function | Kept: an error is safer than a silent skip, case 17 |
| `REF-101` and `REF 101` count as different references | Left as it is until real bank statements are seen |
| A long list: 300,000 transactions took 0.7 seconds in one run of the first version | No change needed. There is no test for it |
