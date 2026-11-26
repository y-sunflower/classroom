---
icon: lucide/shield-check
---

# Ethical issues

Marketing data can help people find a product they want. It can also expose private details, exclude people from opportunities, or use someone's situation to pressure them. Before acting on a model or a customer segment, ask **who benefits, who could be harmed, and what would a customer expect us to do with this information?**

We'll use three connected questions: **privacy**, **targeting**, and **fairness**. There's rarely a chart or model that answers them for us. People have to make the call and explain it.

## Privacy: what information do we really need?

The campaign dataset includes a `customer_id`, campaign message, clicks, purchases, dates, and attributed revenue. It doesn't contain a customer's name, but the ID still lets a company link activity across sends. **Removing a name doesn't automatically make a row anonymous.**

Before collecting or using customer data, ask:

- What decision are we trying to make?
- Could we answer it with fewer details or with totals for a group instead of individual records?
- Would a customer expect this use of their data?
- Can someone understand and control whether they receive the message?
- Who can access the data, and how long does the project need to keep it?

For example, a marketing team might need a campaign's total clicks by message variant. It usually doesn't need to put customer IDs on a slide that is shared widely. Keep the detail only where it is necessary for the work.

## Targeting: useful personalization or pressure?

Personalization can be helpful: showing a customer a product they have been looking for is different from repeatedly pressuring someone who is in a difficult situation. The same data point can feel reasonable in one context and intrusive in another.

Be especially careful with sensitive information or guesses about someone's health, finances, family situation, or other private circumstances. A prediction can be wrong, and even a correct prediction might be inappropriate to use for an ad. Don't assume that because a tool can infer something, the company should act on it.

!!! question "A marketing scenario"

    A retailer notices that some customers browse a product related to debt support. The team proposes a personalized discount message and several reminder ads. What would make this useful? What could make it feel invasive or manipulative? What could the customer do if they don't want the ads?

## Fairness: who gets reached, offered, or left out?

Marketing systems can distribute attention and offers unevenly. A model might predict that some groups are more likely to buy, then show fewer offers to the groups with lower predictions. That can become self-reinforcing: the people who see fewer offers also have fewer chances to respond.

Here's a **fictional, group-level example**. It has no real customer records. The offers were sent to different shares of each age band. The click rate among people who received an offer is similar, but that alone doesn't tell us whether the difference in reach is fair or justified.

| Age band | Eligible customers | Offers sent | Clicks |
| --- | ---: | ---: | ---: |
| 18–24 | 2,000 | 1,200 | 144 |
| 25–44 | 5,000 | 4,500 | 675 |
| 45+ | 3,000 | 900 | 135 |

We can calculate the offer rate for each group with a few Polars expressions:

```python exec="on" source="above" result="text" session="ethics-rates"
import polars as pl

audience = pl.DataFrame({
    "age_band": ["18-24", "25-44", "45+"],
    "eligible": [2000, 5000, 3000],
    "offers_sent": [1200, 4500, 900],
    "clicks": [144, 675, 135],
})

rates = audience.with_columns(
    offer_rate=pl.col("offers_sent") / pl.col("eligible"),
    click_rate=pl.col("clicks") / pl.col("offers_sent"),
)

print(rates)
```

### Exercise: investigate before judging

- Which age band received the smallest share of available offers? Calculate the offer rates.
- Compare click rates among people who received an offer. What do those rates tell you, and what don't they tell you?
- What might explain the difference in offer rates? List at least two possibilities, including one that might be unfair.
- What information would you ask the marketing team to check before deciding whether to launch this targeting rule?
- Who should review the targeting decision, and what should happen if customers report a problem?

The numbers show a difference to investigate. **They don't prove discrimination by themselves.** We'd need context about the campaign goal, the eligible audience, how the targeting rule was built, and who was excluded.

## Exercise: make the decision reviewable

Your team wants to use a predicted purchase score to decide who receives a discount. Draft a short review note that answers these questions:

- What customer benefit is the offer supposed to provide?
- What data goes into the score? Is any of it especially private or an indirect clue about a sensitive trait?
- Who is less likely to see the offer? Could the rule leave out a group of people who would benefit?
- How will the team check outcomes across groups and listen to customer feedback?
- Can a person opt out, ask for help, or get the same information another way?
- When will the team review the rule again or stop using it?

!!! abstract "A simple rule of thumb"

    Use the least personal data that can answer the question, be clear about how it is used, and check who the decision leaves out. If you can't explain the choice to the people affected by it, pause and look again.
