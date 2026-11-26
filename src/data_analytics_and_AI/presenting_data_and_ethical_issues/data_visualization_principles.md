---
icon: lucide/chart-no-axes-column-increasing
---

# Data visualization principles

A chart is useful when it helps someone answer a real question. Before plotting anything, ask: **who needs this, what do they need to decide, and what should they notice first?** A marketing manager deciding where to spend next month's budget needs a different view from an analyst checking whether a campaign tracked correctly.

## Match the chart to the question

| Question | A good place to start | Example |
| --- | --- | --- |
| How did a measure change over time? | Line chart | Weekly click-through rate |
| Which categories are larger or smaller? | Bar chart | Purchases by campaign |
| How are values spread out? | Histogram | Order values or time on a page |
| Do two measures move together? | Scatter plot | Time on site and order value |
| What are the exact values? | Table | Campaign results for a report |

These are starting points, not rules. A bar chart can show a trend when dates are categories, but a line usually makes the order over time clearer. A pie chart is rarely the easiest way to compare several campaign results; bars are simpler to read.

## Start with the audience and the takeaway

Imagine your audience only looks at the chart for a few seconds. The title should say what the chart is about, and often the main point too. “Campaign results” is vague. “Variant B received more clicks in the Back to Routine email test” gives the audience a question to check against the chart.

Make sure the chart has the information needed to understand it:

- Name both axes and include units, such as `Click-through rate (%)`.
- Make the time period and audience clear.
- Say what the denominator is when you show a rate. Clicks per send and clicks per website visit are different measures.
- Include a source, date, or note when the data needs context.
- Use color to carry meaning, and make sure the chart still works in grayscale or for people with color-vision differences.

## Counts and rates tell different stories

If one campaign was sent to 10,000 people and another to 1,000, the first might get more clicks just because more people saw it. Compare **rates** when the question is about performance per send, and show the counts too so the audience can see how much data is behind each rate.

Here we'll compare two message variants from the course's Back to Routine email campaign. One row in this dataset is one campaign send.

<csv-table src="../data/marketing_campaigns.csv" caption="Marketing campaign sends" page-size="6" download="marketing_campaigns.csv"></csv-table>

- Download `marketing_campaigns.csv` from the table and save it in the folder where you'll create your Python file.
- Create a file called `visualization.py`.
- The course setup already includes Polars and Matplotlib. If you need to add them to a new project, run `uv add polars matplotlib` in its terminal.

### Example: calculate the purchase rate

For this exercise, a purchase rate means **purchases divided by sends**. The rows for A and B are part of the same campaign and channel, so this is a more useful comparison than mixing every campaign together.

```python exec="on" source="above" result="text" session="viz-principles" workdir="src/data_analytics_and_AI/data"
import polars as pl

campaigns = pl.read_csv("marketing_campaigns.csv")

back_to_routine = (
    campaigns.filter(pl.col("campaign_name") == "Back to Routine")
    .group_by("message_variant")
    .agg(
        sends=pl.len(),
        clicks=pl.col("clicked").cast(pl.Int64).sum(),
        purchases=pl.col("purchased").cast(pl.Int64).sum(),
        revenue=pl.col("amount_purchased").sum(),
    )
    .with_columns(
        click_rate=pl.col("clicks") / pl.col("sends"),
        purchase_rate=pl.col("purchases") / pl.col("sends"),
    )
    .sort("message_variant")
)

print(back_to_routine)
```

The rates are decimals in the table, so `0.02` means 2%. Use `.mean()` on a true/false column for the same kind of rate, or divide the number of `True` values by the number of rows. Here we cast true/false to 1 and 0 so that `.sum()` counts the events.

### Example: make a chart that answers one question

Let's focus on just one measure: **what share of sends led to a purchase?** Bar heights start at zero, the values are shown as percentages, and the title names the campaign.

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
        purchases=pl.col("purchased").cast(pl.Int64).sum(),
    )
    .with_columns(purchase_rate=pl.col("purchases") / pl.col("sends"))
    .sort("message_variant")
)

variants = back_to_routine["message_variant"].to_list()
purchase_rates = [rate * 100 for rate in back_to_routine["purchase_rate"].to_list()]
sends = back_to_routine["sends"].to_list()

fig, ax = plt.subplots(figsize=(6, 4))
bars = ax.bar(variants, purchase_rates, color=["#6688a6", "#e28e54"])
ax.bar_label(bars, labels=[f"{rate:.1f}%" for rate in purchase_rates], padding=4)
ax.set_title("Purchase rate by message variant\nBack to Routine email")
ax.set_xlabel("Message variant")
ax.set_ylabel("Purchase rate (%)")
ax.set_ylim(0, max(purchase_rates) * 1.25)
ax.text(0.5, -0.23, f"Sends: A = {sends[0]:,}; B = {sends[1]:,}", ha="center", transform=ax.transAxes)
fig.tight_layout()
plt.show()
show_inline(fig, "Bar chart of purchase rate for message variants A and B in the Back to Routine email campaign")  # markdown-exec: hide
```

In Positron, `plt.show()` displays the figure. On this page, the small hidden line after it also lets the chart appear right under the code. The chart is still made with regular Matplotlib commands.

Variant B has a higher purchase rate in this example. **That does not automatically mean it is the better message for every campaign.** We still want to check the sample size, the value of those purchases, the cost of the campaign, and whether the test was run fairly.

## Keep the picture easy to read

- Keep a bar chart's vertical axis at zero when comparing bar lengths.
- Sort category bars in a useful order, often from largest to smallest.
- Use a line chart for ordered time points, and label the time period.
- Use a small number of colors. Reuse a color consistently if it means the same thing across charts.
- Avoid 3D effects, decorative backgrounds, and labels that compete with the data.
- For small differences, label the values or show a table as well as the chart.

## Exercise: choose a chart before you code

For each marketing question, write down the chart you would try first and one thing you would put in its title or labels.

- Which of five campaign messages got the most purchases?
- Did website visits increase or decrease over the last 12 weeks?
- Are most orders around €20, or is there a long tail of expensive orders?
- Do visitors who spend longer on the product page tend to purchase more often?
- What were the exact number of sends, clicks, purchases, and revenue for variants A and B?

For each one, say whether you would show a count, a rate, or both. Explain your choice to someone who works in marketing but has not studied data science.

## Exercise: improve the title

Rewrite each title so that it tells the audience what is being compared and when.

- `Revenue`
- `Clicks by source`
- `Results`

Then decide whether you need a subtitle or a note to explain the audience, campaign dates, currency, or denominator.
