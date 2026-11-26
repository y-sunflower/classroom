---
icon: lucide/chart-spline
---

# Data visualization exercises

Now it's your turn. We'll use **Matplotlib** for every chart and the same campaign data we've already explored. The goal is to make a chart that helps a marketing teammate answer a question, not to memorize plotting commands.

<csv-table src="../data/marketing_campaigns.csv" caption="Marketing campaign sends" page-size="6" download="marketing_campaigns.csv"></csv-table>

- Save `marketing_campaigns.csv` in the same folder as your new `marketing_charts.py` file.
- We'll use Polars to prepare a small summary and Matplotlib to draw it.

Matplotlib gives you a figure (`fig`) and a plotting area (`ax`). Add bars with `ax.bar(...)`, draw a line with `ax.plot(...)`, label the chart with `ax.set_title(...)` and `ax.set_xlabel(...)`, and use `plt.show()` to display it in Positron.

## Exercise: compare two message variants

Filter to the **Back to Routine** campaign. Group by `message_variant` and calculate the sends, clicks, and purchases. Add a `click_rate` column by dividing clicks by sends.

```python
import polars as pl

campaigns = pl.read_csv("marketing_campaigns.csv")

back_to_routine = (
    campaigns.filter(pl.col("campaign_name") == "Back to Routine")
    .group_by("message_variant")
    .agg(
        sends=pl.len(),
        clicks=pl.col("clicked").cast(pl.Int64).sum(),
        purchases=pl.col("purchased").cast(pl.Int64).sum(),
    )
    # TODO: create click_rate = clicks / sends
    # TODO: sort by message_variant
)

print(back_to_routine)
```

Now make a bar chart of `click_rate` with Matplotlib. Add a title, an x-axis label, and a y-axis label that includes `%`. Show the values above the bars.

```python
import matplotlib.pyplot as plt

variants = back_to_routine["message_variant"].to_list()
click_rates = [rate * 100 for rate in back_to_routine["click_rate"].to_list()]

fig, ax = plt.subplots(figsize=(6, 4))
bars = ax.bar(variants, click_rates, color="#6688a6")

# TODO: add labels to the bars, formatted as percentages
# TODO: add a title and axis labels
# TODO: show the figure
```

### Think about what the chart says

- Which variant has a higher click rate? What are the actual percentages?
- How many sends does each rate represent?
- Does a higher click rate prove that the message caused more purchases? What other measure would you check?
- Write one sentence you would put in a marketing report. Don't claim more than the chart shows.

!!! tip

    `ax.bar_label(bars, labels=[...])` adds text to the bars. For example, `labels=[f"{rate:.1%}" for rate in click_rates]` formats each decimal as a percentage.

## Exercise: counts or rates?

The next block is intentionally incomplete. Calculate both the **number of clicks** and the **click rate** for each message variant. Then make a two-panel figure so the audience can compare the counts and the rates side by side.

```python
# TODO: use back_to_routine to create a bar chart of clicks
# TODO: make a second bar chart of click_rate
# TODO: give each panel a title and label its y-axis
```

Which panel would you show if your question was “How much activity did this campaign generate?” Which one if the question was “Which message performed better per person reached?” Why is it useful to show the number of sends too?

## Exercise: look at change over time

For the New Year Reset campaign, group the sends by month. The date is stored as text in `sent_date`, so `.str.slice(0, 7)` keeps the `YYYY-MM` part. Calculate a click rate for each month and draw it as a line chart.

```python
new_year = campaigns.filter(pl.col("campaign_name") == "New Year Reset")

monthly = (
    new_year.with_columns(month=pl.col("sent_date").str.slice(0, 7))
    .group_by("month")
    .agg(
        sends=pl.len(),
        clicks=pl.col("clicked").cast(pl.Int64).sum(),
    )
    .with_columns(click_rate=pl.col("clicks") / pl.col("sends"))
    .sort("month")
)

print(monthly)
```

```python
months = monthly["month"].to_list()
monthly_rates = [rate * 100 for rate in monthly["click_rate"].to_list()]

fig, ax = plt.subplots(figsize=(8, 4))
# TODO: draw a line with markers
# TODO: label the axes (including Click-through rate (%)) and add a title
# TODO: show the figure
```

How many sends are behind each monthly rate? Would you describe a one-month change as a real trend? What extra information would help you decide?

## Exercise: choose the better chart

For each pair, choose the chart that would be easier for a marketing team to read. Explain what the other chart makes harder.

- A line chart or a pie chart for weekly sales over 12 weeks.
- A horizontal bar chart or a 3D pie chart for comparing ten traffic sources.
- A histogram or one average for showing how order values are distributed.
- A table or a bar chart for looking up the exact revenue of each of four campaigns.

There isn't always one correct chart. State the question first, then make the case for the one you chose.

## Exercise: make a chart review checklist

Swap charts with a classmate. For each chart, check whether you can quickly find:

- the question the chart answers
- the audience, period, and unit
- the denominator for any percentage
- how many observations the chart includes
- a title that describes what is shown
- a scale that does not exaggerate the comparison

Give the author one suggestion that would make the chart easier to trust or read.
