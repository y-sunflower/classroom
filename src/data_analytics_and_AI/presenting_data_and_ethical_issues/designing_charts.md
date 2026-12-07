---
icon: lucide/chart-column-increasing
---

```python exec="on" session="viz"
import io
import html
from urllib.parse import quote
import re

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt
import polars as pl
from plotnine import (
    aes, coord_flip, element_blank, element_text, facet_wrap, geom_area,
    geom_boxplot, geom_col, geom_density, geom_histogram, geom_jitter, geom_line,
    geom_point, geom_segment, geom_tile, geom_violin, ggplot, labs,
    scale_fill_gradient, scale_fill_manual, scale_x_continuous, scale_y_continuous,
    scale_y_log10, theme, theme_minimal, theme_void, ylim
)

BLUE, ORANGE, GREY = "#315cce", "#a44218", "#c9c9c9"
FAMILIES = {
    "Distribution": "#315cce",
    "Correlation": "#8e5cc2",
    "Ranking": "#a44218",
    "Part of a whole": "#2a9d8f",
    "Evolution": "#d1495b",
}
DATA = "src/data_analytics_and_AI/data/"
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

sales = pl.read_csv(DATA + "sales.csv", try_parse_dates=True)
products = pl.read_csv(DATA + "products.csv")
visits = pl.read_csv(DATA + "website_analytics.csv", try_parse_dates=True)
food = pl.read_csv(DATA + "food_subscription.csv")

MONTH_AXIS = scale_x_continuous(breaks=list(range(1, 13)), labels=[m[0:3] for m in MONTHS])
EURO_K = scale_y_continuous(labels=lambda values: [f"{v / 1000:.0f}k" for v in values])

THEME = theme_minimal() + theme(
    panel_grid_minor=element_blank(),
    plot_title=element_text(size=13, ha="left", weight="bold"),
    axis_title=element_text(size=10, color="#555555"),
)


def to_svg(fig, description):
    buf = io.StringIO()
    fig.savefig(buf, format="svg", bbox_inches="tight", facecolor="white")
    plt.close(fig)
    markup = re.sub(r"^.*?(?=<svg)", "", buf.getvalue(), flags=re.S)
    return markup.replace("<svg ", f'<svg role="img" aria-label="{html.escape(description, quote=True)}" ', 1)


def svg(chart, width=6, height=3.5, description=""):
    return to_svg((chart + theme(figure_size=(width, height))).draw(), description)


def show(chart, description, width=6, height=3.5):
    data = chart.data
    csv_url = "data:text/csv;charset=utf-8," + quote(data.to_csv(index=False))
    summary = data.describe(include="all").fillna("—").to_html(border=0)
    print(f'<figure class="chart">{svg(chart, width, height, description)}'
          f'<figcaption>{html.escape(description)}</figcaption></figure>'
          f'<details><summary>Read the data summary</summary>'
          f'<div class="chart-data" tabindex="0" role="region" aria-label="Data summary: {html.escape(description, quote=True)}">{summary}</div>'
          f'<a href="{html.escape(csv_url, quote=True)}" download="chart-data.csv">Download the full data for this chart (CSV)</a></details>')


def preview(df, n=4):
    head = df.head(n)
    lines = ["| " + " | ".join(head.columns) + " |", "|" + "---|" * head.width]
    lines += ["| " + " | ".join(str(v) for v in row) + " |" for row in head.iter_rows()]
    lines.append("| " + " | ".join("…" for _ in head.columns) + " |")
    print("\n".join(lines))
```

## Choosing the right chart

The right chart depends on **your data** and **your question**, not on taste. We'll use the framework from <a href="https://www.data-to-viz.com/" target="_blank">data-to-viz.com</a>.

### Start from the data

<div class="grid cards" markdown>

-   :lucide-hash:{ .lg .middle } **Numeric**

    ---

    Numbers you can measure

    `price` · `age` · `time_spent`

-   :lucide-tags:{ .lg .middle } **Categorical**

    ---

    Groups or labels

    `country` · `channel` · `category`

-   :lucide-shapes:{ .lg .middle } **Numeric + categorical**

    ---

    A number for each group

    `price` per `category`

-   :lucide-calendar-days:{ .lg .middle } **Time series**

    ---

    A number that changes over time

    `revenue` per `month`

-   :lucide-map-pin:{ .lg .middle } **Map**

    ---

    Places, regions, coordinates

    `region` · `latitude`

-   :lucide-network:{ .lg .middle } **Network**

    ---

    Links between things

    `from` → `to` (web pages, financial transactions, social networks)

</div>

### Follow the tree

```mermaid
graph LR
    accTitle: Choosing a chart
    accDescr: Numeric distributions use histograms or density plots. Numeric relationships use scatter plots or heatmaps. Categories use bars, lollipops or part-of-whole charts. Numeric values within categories use box plots or violins. Time series use lines, areas or small multiples. Maps and networks use specialist diagrams.
  data{{What is your data?}}
  data --> num[Numeric]
  data --> cat[Categorical]
  data --> numcat[Numeric + categorical]
  data --> time[Time series]
  data --> other[Map or network]

  num --> num1[1 variable] --> d1([Histogram · Density])
  num --> num2[2 variables] --> c1([Scatter plot])
  num --> num3[3+ variables] --> c2([Heatmap · Correlogram])

  cat --> cat1[1 variable] --> r1([Barplot · Lollipop])
  cat1 --> p1([Waffle · Donut])
  cat --> cat2[2+ variables] --> p2([Stacked barplot · Treemap])

  numcat --> nc1[1 value per group] --> r2([Barplot · Lollipop])
  numcat --> nc2[many values per group] --> d2([Boxplot · Violin])

  time --> t1[1 series] --> e1([Line · Area])
  time --> t2[several series] --> e2([Small multiples · Stacked area])

  other --> o1([Choropleth · Sankey · Network])

  classDef distribution fill:#315cce,color:#fff,stroke:none
  classDef correlation fill:#8e5cc2,color:#fff,stroke:none
  classDef ranking fill:#a44218,color:#fff,stroke:none
  classDef part fill:#146b61,color:#fff,stroke:none
  classDef evolution fill:#d1495b,color:#fff,stroke:none
  class d1,d2 distribution
  class c1,c2 correlation
  class r1,r2 ranking
  class p1,p2 part
  class e1,e2 evolution
  classDef other fill:#595959,color:#fff,stroke:none
  class o1 other
```

### The chart families

Each colour in the tree is a **family**: charts that answer the same kind of question.

```python exec="on" html="on" session="viz"
def thumb(chart, name):
    return svg(chart + theme_void() + theme(legend_position="none"), 2.4, 1.6, f"{name}: example chart shape; see the labelled examples below for data.")


monthly = (
    sales.group_by(month=pl.col("date").dt.month())
    .agg(revenue=pl.col("transaction_total").sum())
    .sort("month")
    .to_pandas()
)
by_channel = (
    sales.group_by(month=pl.col("date").dt.month(), channel=pl.col("sales_channel"))
    .agg(n=pl.len())
    .sort("month")
    .to_pandas()
)
pref = food.group_by("food_preference").agg(n=pl.len()).sort("n").to_pandas()
pref["food_preference"] = pref["food_preference"].astype("category").cat.reorder_categories(pref["food_preference"].tolist())
cat_price = (
    products.group_by("category").agg(price=pl.col("list_price").mean()).sort("price").to_pandas()
)
cat_price["category"] = cat_price["category"].astype("category").cat.reorder_categories(cat_price["category"].tolist())
heat = (
    sales.group_by(month=pl.col("date").dt.month(), weekday=pl.col("date").dt.weekday())
    .agg(n=pl.len())
    .to_pandas()
)
mix = food.group_by("food_preference", "subscription_level").agg(n=pl.len()).to_pandas()
churn_rate = round(food["churn"].mean() * 100)
waffle = pl.DataFrame(
    {"x": [i % 10 for i in range(100)], "y": [i // 10 for i in range(100)], "churn": [i < churn_rate for i in range(100)]}
).to_pandas()
food_pd = food.to_pandas()

gallery = {
    "Distribution": {
        "Histogram": ggplot(food_pd, aes("tenure_months")) + geom_histogram(bins=25, fill=FAMILIES["Distribution"], color="white"),
        "Density": ggplot(food_pd, aes("tenure_months")) + geom_density(fill=FAMILIES["Distribution"], color="none", alpha=0.8),
        "Boxplot": ggplot(food_pd, aes("subscription_level", "tenure_months")) + geom_boxplot(fill=FAMILIES["Distribution"], color="#1d3a85", outlier_shape=""),
        "Violin": ggplot(food_pd, aes("food_preference", "tenure_months")) + geom_violin(fill=FAMILIES["Distribution"], color="none"),
    },
    "Correlation": {
        "Scatter plot": ggplot(products.to_pandas(), aes("list_price", "opening_stock")) + geom_point(color=FAMILIES["Correlation"], size=1.5),
        "Heatmap": ggplot(heat, aes("month", "weekday", fill="n")) + geom_tile(color="white") + scale_fill_gradient(low="#e6dcf2", high=FAMILIES["Correlation"]),
    },
    "Ranking": {
        "Barplot": ggplot(pref, aes("food_preference", "n")) + geom_col(fill=FAMILIES["Ranking"]) + coord_flip(),
        "Lollipop": ggplot(cat_price, aes("category", "price")) + geom_segment(aes(xend="category", y=0, yend="price"), color=FAMILIES["Ranking"]) + geom_point(color=FAMILIES["Ranking"], size=2.5) + coord_flip(),
    },
    "Part of a whole": {
        "Stacked barplot": ggplot(mix, aes("food_preference", "n", fill="subscription_level")) + geom_col(position="fill") + scale_fill_manual(values=["#2a9d8f", "#7cc8bd", "#c6e8e3"]),
        "Waffle": ggplot(waffle, aes("x", "y", fill="churn")) + geom_tile(color="white", size=0.8) + scale_fill_manual(values=["#c6e8e3", "#2a9d8f"]),
    },
    "Evolution": {
        "Line": ggplot(monthly, aes("month", "revenue")) + geom_line(color=FAMILIES["Evolution"], size=1),
        "Area": ggplot(monthly, aes("month", "revenue")) + geom_area(fill=FAMILIES["Evolution"], alpha=0.85),
        "Stacked area": ggplot(by_channel, aes("month", "n", fill="channel")) + geom_area() + scale_fill_manual(values=["#d1495b", "#e88a96", "#f5c9cf"]),
    },
}

gallery_html = []
for family, charts in gallery.items():
    color = FAMILIES[family]
    figures = "".join(
        f'<figure>{thumb(chart, name)}<figcaption>{name}</figcaption></figure>' for name, chart in charts.items()
    )
    gallery_html.append(
        f'<div class="chart-family" style="--family: {color}">'
        f'<p class="chart-family__name">{family}</p>'
        f'<div class="chart-gallery">{figures}</div></div>'
    )
print("".join(gallery_html))
```

!!! tip "Not sure?"

    | You want to show... | Family |
    |---|---|
    | how values are **spread** | **Distribution** |
    | if two numbers **move together** | **Correlation** |
    | which group is **bigger** | **Ranking** |
    | how a total is **split** | **Part of a whole** |
    | how something **changes over time** | **Evolution** |

## Pick the chart

!!! question "Try it yourself"

    For each question below:

    - Look at the data preview and find the **type** of each variable.
    - Follow the tree and pick a chart.
    - Only then, open the **Reveal** block.

### The basket size

**How much do customers spend per transaction?**

```python exec="on" session="viz"
preview(sales.select("transaction_id", "date", "transaction_total"))
```

??? success "Reveal"

    ==Numeric → 1 variable → **Histogram**==

    ```python exec="on" html="on" session="viz"
    show(
        ggplot(sales.to_pandas(), aes("transaction_total"))
        + geom_histogram(binwidth=10, fill=BLUE, color="white")
        + labs(x="Transaction total (€)", y="Transactions")
        + THEME,
        description="Histogram of transaction totals in euros, showing how many transactions fall into each €10 interval.",
    )
    ```

---

### Traffic sources

**Which traffic source brings the most visits to the website?**

```python exec="on" session="viz"
preview(visits.select("visit_id", "visit_date", "traffic_source"))
```

??? success "Reveal"

    ==Categorical → 1 variable → **Barplot**== (or lollipop), **sorted**

    ```python exec="on" html="on" session="viz"
    src = visits.group_by("traffic_source").agg(n=pl.len()).sort("n").to_pandas()
    src["traffic_source"] = src["traffic_source"].astype("category").cat.reorder_categories(src["traffic_source"].tolist())
    show(
        ggplot(src, aes("traffic_source", "n"))
        + geom_col(fill=ORANGE)
        + coord_flip()
        + labs(x="", y="Visits")
        + THEME,
        description="Horizontal bar chart ranking traffic sources by their number of website visits.",
    )
    ```

---

### Website traffic

**How many visits does the website get each week?**

```python exec="on" session="viz"
preview(visits.select("visit_id", "visit_date", "traffic_source").sort("visit_date"))
```

??? success "Reveal"

    ==Time series → 1 series → **Line chart**==

    ```python exec="on" html="on" session="viz"
    weekly = (
        visits.sort("visit_date")
        .group_by_dynamic("visit_date", every="1w")
        .agg(n=pl.len())
        .filter(pl.col("visit_date").is_between(pl.date(2025, 1, 1), pl.date(2025, 12, 22)))
        .to_pandas()
    )
    show(
        ggplot(weekly, aes("visit_date", "n"))
        + geom_line(color="#d1495b", size=1)
        + labs(x="", y="Visits")
        + ylim(140, 250)
        + THEME,
        description="Line chart showing website visits per week in 2025.",
    )
    ```

---

### Price vs sales

**Do expensive products sell less?**

```python exec="on" session="viz"
units = (
    sales.group_by("product_id").agg(units_sold=pl.col("quantity").sum())
    .join(products.select("product_id", "product_name", "list_price"), on="product_id")
    .select("product_name", "list_price", "units_sold")
    .sort("product_name")
)
preview(units)
```

??? success "Reveal"

    ==Numeric → 2 variables → **Scatter plot**==

    ```python exec="on" html="on" session="viz"
    show(
        ggplot(units.to_pandas(), aes("list_price", "units_sold"))
        + geom_point(color="#8e5cc2", size=3, alpha=0.8)
        + labs(x="List price (€)", y="Units sold")
        + THEME,
        description="Scatter plot comparing each product’s list price in euros with its total units sold.",
    )
    ```

---

### Delivery issues

**Do customers with more delivery issues give lower satisfaction scores?**

```python exec="on" session="viz"
preview(food.select("subscription_level", "delivery_issues_6m", "satisfaction_score"))
```

??? success "Reveal"

    ==Numeric + categorical → many values per group → **Boxplot**== (or violin)

    Here `delivery_issues_6m` is a number, but it only takes a few values, so we can treat it as groups.

    ```python exec="on" html="on" session="viz"
    issues = food.with_columns(pl.col("delivery_issues_6m").cast(pl.String)).to_pandas()
    show(
        ggplot(issues, aes("delivery_issues_6m", "satisfaction_score"))
        + geom_boxplot(fill=BLUE, color="#1d3a85", alpha=0.85)
        + labs(x="Delivery issues (last 6 months)", y="Satisfaction score")
        + THEME,
        description="Box plots comparing satisfaction scores for each number of delivery issues in the last six months.",
    )
    ```

---

### Returns by channel

**For each sales channel, what share of transactions is returned?**

> `return_status` can be `full`, `partial` or `none`.

```python exec="on" session="viz"
preview(sales.select("transaction_id", "sales_channel", "return_status"))
```

??? success "Reveal"

    ==Categorical → 2 variables → **Stacked barplot** (100%)==

    ```python exec="on" html="on" session="viz"
    returns = sales.group_by("sales_channel", "return_status").agg(n=pl.len()).to_pandas()
    returns["return_status"] = returns["return_status"].astype("category").cat.reorder_categories(["none", "partial", "full"])
    show(
        ggplot(returns, aes("sales_channel", "n", fill="return_status"))
        + geom_col(position="fill")
        + coord_flip()
        + scale_fill_manual(values=["#c6e8e3", "#7cc8bd", "#2a9d8f"])
        + labs(x="", y="Share of transactions", fill="Return")
        + THEME,
        description="Stacked bars comparing the shares of full, partial and unreturned transactions by sales channel.",
    )
    ```

## Wrong chart, fix it

!!! question ""

    Each chart below uses the **wrong chart type**. For each one:

    - Find what makes it hard to read.
    - Pick a better chart with the tree.
    - Open the **Reveal** block to compare.

### Revenue pie

```python exec="on" html="on" session="viz"
pie_data = monthly.copy()
fig, ax = plt.subplots(figsize=(5, 5))
ax.pie(
    pie_data["revenue"],
    labels=MONTHS,
    colors=plt.cm.tab20.colors[:12],
    wedgeprops={"edgecolor": "white"},
)
ax.set_title("Revenue per month in 2025", loc="left", fontweight="bold")
print(f'<div class="chart chart--small">{to_svg(fig, "Pie chart dividing annual revenue into twelve monthly slices; comparing month-to-month changes is difficult.")}</div>')
print(pie_data.to_html(index=False, border=0))
```

??? success "Reveal"

    **Time series in a pie.** Slices hide the order of months, and nobody can compare 12 slices of almost the same size. ==Time series → **Line chart**==

    ```python exec="on" html="on" session="viz"
    show(
        ggplot(monthly, aes("month", "revenue"))
        + geom_line(color="#d1495b", size=1.2)
        + geom_point(color="#d1495b", size=2.5)
        + MONTH_AXIS
        + EURO_K
        + labs(x="", y="Revenue (€)")
        + THEME,
        description="Line chart showing total revenue in euros for each month of 2025.",
    )
    ```

---

### Connected categories

```python exec="on" html="on" session="viz"
cat_revenue = (
    sales.join(products.select("product_id", "category"), on="product_id")
    .group_by("category")
    .agg(revenue=pl.col("transaction_total").sum())
    .sort("category")
    .to_pandas()
)
show(
    ggplot(cat_revenue, aes("category", "revenue", group=1))
    + geom_line(color=BLUE, size=1.2)
    + geom_point(color=BLUE, size=3)
    + EURO_K
    + labs(title="Revenue per category", x="", y="Revenue (€)")
    + THEME,
    description="Line connecting revenue totals for alphabetically ordered product categories; the connections imply continuity between separate categories.",
)
```

??? success "Reveal"

    **A line between categories.** A line means "something continuous", like time. Here the order is just alphabetical, so the ups and downs mean nothing. ==Numeric + categorical → 1 value per group → **Barplot**== (or lollipop), **sorted**

    ```python exec="on" html="on" session="viz"
    ranked = cat_revenue.sort_values("revenue")
    ranked["category"] = ranked["category"].astype("category").cat.reorder_categories(ranked["category"].tolist())
    show(
        ggplot(ranked, aes("category", "revenue"))
        + geom_segment(aes(xend="category", y=0, yend="revenue"), color=ORANGE, size=1.2)
        + geom_point(color=ORANGE, size=4)
        + coord_flip()
        + EURO_K
        + labs(title="Revenue per category", x="", y="Revenue (€)")
        + THEME,
        description="Lollipop chart ranking product categories by total revenue in euros.",
    )
    ```

---

### The average visit

```python exec="on" html="on" session="viz"
mean_time = visits.group_by("traffic_source").agg(time_spent=pl.col("time_spent").mean()).to_pandas()
show(
    ggplot(mean_time, aes("traffic_source", "time_spent"))
    + geom_col(fill=BLUE)
    + labs(title="Average time spent per visit", x="", y="Time spent (s)")
    + THEME
    + theme(axis_text_x=element_text(rotation=30, ha="right")),
    description="Bar chart showing the average visit duration for each traffic source; averages hide the range of visit lengths.",
)
```

??? success "Reveal"

    **A barplot of averages hides the data.** It suggests a typical visit lasts about 80 seconds. In reality, most visits are much shorter, and a few very long ones pull the average up. ==Numeric + categorical → many values per group → **Boxplot**, **violin** or **jitter**==

    ```python exec="on" html="on" session="viz"
    show(
        ggplot(visits.to_pandas(), aes("traffic_source", "time_spent"))
        + geom_jitter(width=0.3, color=BLUE, alpha=0.08, size=0.6)
        + geom_boxplot(fill="none", color="#1d3a85", outlier_shape="", width=0.5)
        + scale_y_log10()
        + labs(x="", y="Time spent (s, log scale)")
        + THEME
        + theme(axis_text_x=element_text(rotation=30, ha="right")),
        description="Individual visit durations and box plots by traffic source on a logarithmic time scale; many short visits and a few very long ones.",
    )
    ```

---

### Spaghetti

```python exec="on" html="on" session="viz"
cat_monthly = (
    sales.join(products.select("product_id", "category"), on="product_id")
    .group_by("category", "product_name", month=pl.col("date").dt.month())
    .agg(revenue=pl.col("transaction_total").sum())
    .sort("month")
)
show(
    ggplot(cat_monthly.to_pandas(), aes("month", "revenue", color="product_name"))
    + geom_line()
    + MONTH_AXIS
    + EURO_K
    + labs(title="Monthly revenue per product", x="", y="Revenue (€)", color="")
    + THEME
    + theme(legend_position="none"),
    description="Monthly revenue per product: thirty overlapping lines make individual trends hard to follow.",
    height=4,
)
```

??? success "Reveal"

    **Spaghetti chart.** 30 lines on top of each other: impossible to follow a single one. ==Time series → several series → **Small multiples**==, one panel per category, with the other categories in grey as context.

    ```python exec="on" html="on" session="viz"
    per_cat = (
        cat_monthly.group_by("category", "month").agg(pl.col("revenue").sum()).sort("month")
    )
    background = per_cat.rename({"category": "group"}).to_pandas()
    show(
        ggplot(per_cat.to_pandas(), aes("month", "revenue"))
        + geom_line(aes(group="group"), data=background, color=GREY, size=0.6)
        + geom_line(color="#d1495b", size=1.3)
        + facet_wrap("category", ncol=5)
        + scale_x_continuous(breaks=[1, 4, 7, 10], labels=["Jan", "Apr", "Jul", "Oct"])
        + EURO_K
        + labs(title="Monthly revenue per category", x="", y="Revenue (€)")
        + THEME
        + theme(strip_text=element_text(size=11, ha="left", weight="bold")),
        description="Small multiples of monthly revenue per category. Each panel highlights one category against the others in grey.",
        width=9,
        height=3,
    )
    ```

## Test your design eye!

Go to <a href="https://www.matplotlib-journey.com/bonus/design-principles" target="_blank">matplotlib-journey.com/bonus/design-principles</a>
