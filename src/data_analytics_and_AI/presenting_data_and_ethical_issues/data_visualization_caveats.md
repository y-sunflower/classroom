---
icon: lucide/triangle-alert
---

# Data visualization caveats

A chart can use correct numbers and still leave people with the wrong impression. The scale, the categories we leave out, and the way we describe a result all shape the story. That's why it helps to ask both **“Are the numbers right?”** and **“What would a viewer reasonably take away from this?”**

## A small difference can look huge

Here are two views of the same click-rate comparison from the Back to Routine campaign. One bar chart starts at zero; the other zooms in around the values. Which one makes the difference look larger at a glance?

```python exec="on" source="above" html="yes" workdir="src/data_analytics_and_AI/data"
import base64  # markdown-exec: hide
from io import BytesIO  # markdown-exec: hide
import matplotlib  # markdown-exec: hide
import warnings  # markdown-exec: hide
matplotlib.use("Agg")  # markdown-exec: hide
warnings.filterwarnings("ignore", message="FigureCanvasAgg is non-interactive", category=UserWarning)  # markdown-exec: hide

def show_inline(fig, alt_text):  # markdown-exec: hide
    buffer = BytesIO()  # markdown-exec: hide
    fig.savefig(buffer, format="png", dpi=130, bbox_inches="tight")  # markdown-exec: hide
    image = base64.b64encode(buffer.getvalue()).decode("ascii")  # markdown-exec: hide
    print(f'<img alt="{alt_text}" src="data:image/png;base64,{image}">')  # markdown-exec: hide

import polars as pl
import matplotlib.pyplot as plt

campaigns = pl.read_csv("marketing_campaigns.csv")
back_to_routine = (
    campaigns.filter(pl.col("campaign_name") == "Back to Routine")
    .group_by("message_variant")
    .agg(
        sends=pl.len(),
        clicks=pl.col("clicked").cast(pl.Int64).sum(),
    )
    .with_columns(click_rate=pl.col("clicks") / pl.col("sends"))
    .sort("message_variant")
)

variants = back_to_routine["message_variant"].to_list()
rates = [rate * 100 for rate in back_to_routine["click_rate"].to_list()]

fig, axes = plt.subplots(1, 2, figsize=(10, 4), sharex=True)
for ax, bottom, title in zip(axes, [0, 10], ["Starts at zero", "Zoomed vertical scale"]):
    bars = ax.bar(variants, rates, color=["#6688a6", "#e28e54"])
    ax.bar_label(bars, labels=[f"{rate:.1f}%" for rate in rates], padding=3)
    ax.set_ylim(bottom, 21)
    ax.set_title(title)
    ax.set_xlabel("Message variant")
    ax.set_ylabel("Click-through rate (%)")
fig.suptitle("The same click rates can look different")
fig.tight_layout()
plt.show()
show_inline(fig, "Two bar charts with the same click rates, one with a zero baseline and one with a zoomed vertical scale")  # markdown-exec: hide
```

The zoomed view can help when a small difference really matters, but a bar chart uses bar length to encode size, so the missing baseline can exaggerate the gap. A dot plot or a line with a clearly marked scale can be a better way to zoom in. **Always make the scale visible.**

## A famous media example: a tax-rate bar chart

In 2012, Fox Business showed the top marginal tax rate going from 35% to 39.6%. The chart's vertical axis started at 34%, so the higher bar looked several times taller even though the change was 4.6 percentage points. Media Matters compared it with a zero-based version of the same values. [See the chart and comparison](https://www.mediamatters.org/fox-business/dishonest-fox-chart-bush-tax-cut-edition).

This is a useful example of why a viewer should check the axis before deciding how large a change is. It doesn't tell us by itself what the graphic's creator intended.

## A famous media example: an enrollment chart that needed a correction

In 2014, Fox News aired a chart comparing Affordable Care Act enrollment with an original target. The bars were scaled incorrectly, and the show corrected the graphic the following day. [Fox's correction clip](https://www.foxnews.com/video/3418154367001) shows the on-air correction; [coverage at the time](https://finance.yahoo.com/news/fox-news-issues-correction-erroneous-153110143.html) explains the scale error.

The lesson here is broader than “check the axes”: check the data values, the chart scale, and the arithmetic that turns values into visual lengths. Also look for corrections when a publisher finds an error.

## Marketing charts have their own traps

### Counts can hide audience size

Ten thousand clicks sounds better than one thousand clicks. But if the first campaign reached one million people and the second reached ten thousand, comparing the click counts alone answers “which got more clicks?” It does not answer “which was more effective per person reached?” Show the denominator, and choose the rate that matches the question.

### Combining different campaigns can hide the comparison

An A/B test should compare A and B **inside the same experiment**. Campaigns may differ in season, channel, audience, discount, and product. If variant B happened to appear in more holiday emails while A appeared in more summer ads, a combined A/B rate mixes message performance with those other differences. Compare within `experiment_id` first, and then summarize comparable results carefully.

### A rate without its count can be unstable

An 8% rate from 25 sends and an 8% rate from 25,000 sends do not have the same amount of evidence behind them. Show the number of observations. Treat small differences as something to investigate, not as proof that a marketing change worked.

### The chart can show association without cause

People who spend longer on a product page might buy more often. That alone doesn't prove that extra time caused the purchase. They might be more interested already, or they might be comparing options. A chart can reveal a pattern; the design of the study determines what causal claim is justified.

### Revenue isn't profit

The course campaign file includes attributed purchase amounts, but it does not include ad spend, product cost, or the full cost of running each campaign. A revenue chart is not an ROI chart. Before saying a campaign was more profitable, check that you have the costs and the right attribution window.

### The time window changes the story

A short window may make a campaign look unusually successful or unsuccessful. Look for the full period, seasonality, delayed purchases, and what happened before the campaign. Explain why you chose the time window.

## Exercise: audit a chart before sharing it

Imagine a slide titled **“Variant B doubled engagement!”** It shows 12% for A and 18% for B, with the vertical axis running from 11% to 19%. The chart doesn't show the number of sends, purchases, dates, or campaign costs.

- What exactly doubled? Calculate the percentage-point change and the relative change.
- What impression does the scale create? How would you redraw or relabel it?
- What denominator and sample size do you need?
- What other outcome might matter more to the business than engagement?
- What would you need before saying B caused an improvement?

## Exercise: review the media examples

For each example above, describe the chart choice that could mislead a viewer and the information that helps correct the impression. Then answer these questions:

- Which problem is about a scale, and which is about incorrect scaling of the data?
- Does an incorrect or misleading graphic prove that someone meant to mislead? What additional evidence would you need?
- If your own campaign report had a mistake, how would you correct it and tell the audience?
