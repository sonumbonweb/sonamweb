# The email that did nothing: what an onboarding test taught me · Sonam Bala

Source: https://sonambala.com/the-email-that-did-nothing.html

A welcome prompt lifted agent creation and testing at Bolna. The follow-up email added almost nothing. What the test showed and what we changed next.

December 2026 · Experiment

# The email that did nothing: what an onboarding test taught me

When I started looking at onboarding at Bolna, roughly half of new self-serve signups were leaving without ever building an agent. The goal was to bring that down to 40%. This is the story of the test we ran, and of the email we expected to help that didn’t.

## The setup

From October we tried two onboarding experiences on new signups. One group got a welcome prompt inside the product, followed by an email. Another got the prompt on its own. A small holdout got neither. The plan was to send 60% of signups to prompt and email, 30% to the prompt alone and 10% to the holdout.

I tracked two things in PostHog for each group: whether people created an agent, and whether they actually tested it with a call. Creating an agent is easy to fake as progress. Testing one is where someone starts to believe it works.

## What came back

In the holdout, 48.9% of signups created an agent and 31.9% tested one. With the prompt alone, creation went up to 58.8% and testing to 43.1%. That’s roughly a fifth more people building and about a third more testing, from one well-placed prompt.

Then there was the prompt with the email. Creation came in at 57.5% and testing at 43.5%. Practically the same as the prompt alone. The email was adding almost nothing on top.

## Why I think the email didn’t matter

This bit is my own reading, not something the test proves. The prompt meets people at the exact moment they’re in the product and wondering what to do. The email arrives later, in an inbox, when the moment has passed. Anyone it might have nudged had mostly been nudged already. And across our lifecycle emails, only about a third of new signups opened the welcome email at all, so most people never saw it anyway.

It was a useful thing to learn. It’s very easy in marketing to assume that more touchpoints means more nudging. Sometimes the second touch is just noise.

## What we changed

We used the findings to rebuild onboarding around the next step for each builder. Stage two cut the checklist to four steps: create an agent, test it, get a number, make a first real call. It only shows the step you’re on, so nobody is staring at a list of everything they haven’t done. It went live on 4 November with the same split, and it’s now being fitted into the redesigned Agent Studio.

Overall, the share of signups leaving without an agent came down from 51% to 41% after the onboarding change.

## Email still has a job

I didn’t give up on email, I just stopped asking it to do the prompt’s work. The lifecycle emails in Customer.io (a welcome note, a message when a builder’s first agent goes live, nudges for people who stall) went out with 99% delivered, 26% opened by real readers once automated scans were filtered out, and unsubscribes under 1%. The monthly product wrap improved too. Between July and October its open rate went from 10% to 19%, clicks from 0.2% to 1.3%, and unsubscribes halved to 0.5%.

So email is good for keeping people who already care in the loop. It just wasn’t the thing that got someone from signing up to making their first call. The product was.

## Sources

1. [Activation and retention at Bolna](https://sonambala.com/), Work, sonambala.com. Figures from Bolna’s PostHog and Customer.io data, shown as percentages only.

## Read next

- [Namaste, not thank you](https://sonambala.com/namaste-not-thank-you.html)
- [Four launches, four ways to tell them](https://sonambala.com/bolna-launch-teardowns.html)
- [Funnel fixer](https://sonambala.com/funnel.html) (free tool, growth plays for your product)

[All writing](writing.html)
