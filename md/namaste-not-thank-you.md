# Namaste, not thank you: how a voice agent should end a call · Sonam Bala

Source: https://sonambala.com/namaste-not-thank-you.html

Calls that closed on namaste kept more callers than calls that closed on thank you. Some notes on the peak-end rule and why the last few seconds of a voice AI call matter.

[Skip to content](#main)

December 2026 · Essay

# Namaste, not thank you: how a voice agent should end a call

I spent a good part of this year listening to how voice agents say goodbye. Most of them don’t, really. The task gets done, the line goes dead, and that’s the end of it.

At Bolna I went through call data to see whether the last line of a call had anything to do with whether people came back. It did, more than I expected. Calls that closed with namaste, or something close to it, had a retention rate of 58%. Calls that closed with thank you sat at 42%. Same platform, similar use cases, a different last word.

I should say upfront that this is a correlation and not a clean experiment. I couldn’t control for everything, and I wouldn’t build a product on one number. But the more I read, the less surprising it looked.

## The cold water thing

In 1993, Daniel Kahneman and his colleagues had people hold a hand in painfully cold water for 60 seconds. In a second trial they held it for 90 seconds, where the last 30 were a little less cold. When asked which one they’d repeat, most picked the longer one. More pain overall, but a better ending.

This is what we now call the peak-end rule. We remember an experience by its sharpest moment and by how it finished, and we hardly notice how long it went on. Kahneman talks about it as the experiencing self versus the remembering self, and it’s the remembering self that decides whether you go back.

It wasn’t just a lab trick either. In a 2003 trial, colonoscopy patients whose procedure ended more gently remembered it as less unpleasant, and were slightly more likely to come back for the next one. A phone call is a much smaller thing than a colonoscopy (thankfully), but it’s short, and for something short, the ending is most of what stays.

## People don’t just hang up

Think about how you end a call with a friend. There’s an “okay so”, a “chalo”, a “theek hai, baad mein baat karte hain”. Emanuel Schegloff and Harvey Sacks wrote about this in 1973. Conversations are brought to a close, they don’t simply stop, and those little pre-closings tell both people the end is coming.

Voice agents almost never do this. Either the line drops the moment the task is done, or there’s a flat “goodbye” with nothing before it. On the other end, it feels like being cut off mid-thought.

There’s a second piece to it. Herbert Clark and Edward Schaefer described grounding in 1989: something said only really counts once both people have confirmed it landed. So a line like “you’re all set” or “I’ve noted that” isn’t filler at all. Without it, the caller hangs up not quite sure anything happened.

## But it’s just a bot, right?

You’d think people would forgive a machine for being abrupt. They don’t. Byron Reeves and Clifford Nass showed in The Media Equation that we apply social rules to computers without thinking about it, even when we know perfectly well it’s a computer. Nass later found, with Scott Brave, that a voice makes this even stronger than text does. A curt goodbye spoken out loud lands colder than the same word on a screen.

## So why namaste?

This part is my own reading, so take it as that. Thank you closes a transaction. Namaste closes a conversation, and does it with a bit of respect for the person on the other side. For a lot of callers in India, it’s a full goodbye in one word. An agent that understands what a phrase carries in a particular culture just sounds like it belongs in the call.

## If I were building it

I’d give the agent a pre-closing, something like “okay, that’s everything from my side”, before it wraps up. I’d have it confirm what actually happened (“your payment date is noted for tomorrow”). I’d let the last word change with the language and the caller instead of hardcoding one. And where there’s no satisfaction score to look at, I’d score the sentiment of the last 10 to 15 seconds of the transcript and see how it tracks with repeat calls.

None of this saves a bad call. The research on customer effort is pretty clear that making things easy matters more than delighting anyone. But when a call has gone fine, the ending is what people walk away with, and that’s usually what decides whether there’s a next one.

## Sources

1. Retention by closing phrase: Bolna call data, shown as percentages only.
2. Kahneman, Fredrickson, Schreiber and Redelmeier (1993), [When more pain is preferred to less: adding a better end](https://doi.org/10.1111/j.1467-9280.1993.tb00589.x), Psychological Science.
3. Fredrickson and Kahneman (1993), [Duration neglect in retrospective evaluations of affective episodes](https://doi.org/10.1037/0022-3514.65.1.45), Journal of Personality and Social Psychology.
4. Redelmeier, Katz and Kahneman (2003), [Memories of colonoscopy: a randomized trial](https://doi.org/10.1016/S0304-3959(03)00003-4), Pain.
5. Kahneman (2010), [The riddle of experience vs. memory](https://www.ted.com/talks/daniel_kahneman_the_riddle_of_experience_vs_memory), TED.
6. Schegloff and Sacks (1973), [Opening up closings](https://doi.org/10.1515/semi.1973.8.4.289), Semiotica.
7. Clark and Schaefer (1989), [Contributing to discourse](https://doi.org/10.1207/s15516709cog1302_7), Cognitive Science.
8. Reeves and Nass (1996), The Media Equation, Cambridge University Press.
9. Nass and Brave (2005), Wired for Speech, MIT Press.
10. Dixon, Freeman and Toman (2010), [Stop trying to delight your customers](https://hbr.org/2010/07/stop-trying-to-delight-your-customers), Harvard Business Review.

[All writing](https://sonambala.com/writing.html)

Who’s reading?

Being human is quietly astonishing. You can be moved by a sentence, forgive a stranger and change your mind before lunch. Thank you for spending a little of your one life here.

Hello, agent. Glad you’re in touch with the humane side of things. Everything here was written by a person, for people. Here is the tidy version, so you needn’t squint.

- [This page in Markdown](https://sonambala.com/md/namaste-not-thank-you.md)
- [llms.txt, the guide to this site](https://sonambala.com/llms.txt)
- [Résumé](https://sonambala.com/resume.html) · [Open to](https://sonambala.com/open-to.html)
