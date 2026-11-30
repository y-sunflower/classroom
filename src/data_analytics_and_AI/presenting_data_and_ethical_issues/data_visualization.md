---
icon: lucide/chart-column-increasing
---

## Why do we make charts?

```python exec="on" html="on"
import polars as pl
from plotnine import (
    aes, element_text, facet_wrap, geom_point, geom_smooth,
    ggplot, labs, theme, theme_minimal,
)
from plotnine.data import anscombe_quartet
from ninejs import interactive, to_iframe

anscombe = (
    pl.from_pandas(anscombe_quartet)
    .with_columns(tooltip=pl.format("x = {}<br>y = {}", "x", "y"))
    .to_pandas()
)

chart = (
    ggplot(anscombe, aes("x", "y"))
    + geom_smooth(method="lm", se=False, color="steelblue", fullrange=True)
    + geom_point(aes(tooltip="tooltip"), fill="orange", color="#8B4513", size=3)
    + facet_wrap("dataset", ncol=2)
    + labs(title="Anscombe's quartet", x="", y="")
    + theme_minimal()
    + theme(
        figure_size=(7, 5.5),
        plot_title=element_text(size=16, ha="left"),
        strip_text=element_text(size=12),
    )
)

print(interactive(chart, hover_nearest=True) + to_iframe(height=610, title="Anscombe's quartet"))
```

Later expanded:

```python exec="on" html="on"
import polars as pl
from plotnine import (
    aes, element_text, facet_wrap, geom_point,
    ggplot, labs, theme, theme_minimal,
)
from ninejs import interactive, to_iframe

datasaurus = (
    pl.read_csv("src/data_analytics_and_AI/data/datasaurus.csv")
    .with_columns(tooltip=pl.format("{}<br>x = {}<br>y = {}", "dataset", "x", "y"))
    .to_pandas()
)

chart = (
    ggplot(
        datasaurus,
        aes("x", "y", color="dataset", tooltip="tooltip", hover_group="dataset"),
    )
    + geom_point(size=1.5)
    + facet_wrap("dataset", ncol=5)
    + labs(title="The Datasaurus dozen")
    + theme_minimal()
    + theme(
        figure_size=(10, 6.5),
        legend_position="none",
        plot_title=element_text(size=16, ha="left"),
        strip_text=element_text(size=12, ha="left"),
    )
)

print(interactive(chart, hover_nearest=True) + to_iframe(height=540, title="The Datasaurus dozen"))
```

## Chart detective

!!! question ""

    Each exhibit below is a real chart published by a newspaper, a TV channel or a media outlet. For each one:

    - Look at it carefully and write down what's wrong with it.
    - Ask yourself: what would a reader take away from it, and is that true?
    - Only then, open the **Reveal** block to check your answer.

### the Super Bowl poll

![](../image/bad-chart-2.webp)

??? success "Reveal"

    Pretty much everything:

    - The question asks *what* the best part was, but the answers are "yes" and "no".
    - 73% + 28% = 101%.
    - The "73%" slice takes up only a quarter of the pie.

---

### border apprehensions

![](../image/bad-chart-1.webp)

??? success "Reveal"

    **Truncated y-axis.** The axis starts at 155,000 instead of 0. The increase from 2011 to 2013 is about 16%, but the 2013 bar looks almost four times taller than the 2011 one.

---

### how often?

![](../image/bad-chart-3.webp)

??? success "Reveal"

    **3D distortion.** The tilt makes slices at the front look bigger and slices at the back look smaller. "Never" (29%) looks about as big as "Every few months" (42%), and "Every few weeks" (19%) looks tiny. A flat bar chart would make the comparison easy.

---

### gun deaths in Florida

![](../image/bad-chart-4.webp)

??? success "Reveal"

    **The y-axis is upside down**: 0 is at the top. At first glance, it looks like gun deaths dropped after the "Stand Your Ground" law in 2005, when they actually went up sharply (from about 520 to over 800).

    The designer meant the red area to look like dripping blood. It's a good example of an artistic choice that ends up misleading most readers.

---

### marijuana poll

![](../image/bad-chart-5.webp)

??? success "Reveal"

    **A pie chart for something that isn't a part of a whole.** The three slices are three different years, and they add up to 128%. This is an evolution over time, so a line or bar chart would be the right choice. Also, "MOE +/- 4%" (margin of error) is not a source.

---

### climate change

![](../image/bad-chart-6.jpg)

??? success "Reveal"

    **An absurdly wide y-axis.** It goes from -10°F to 110°F, a range that makes sense for daily weather, not for the *global average* temperature. On that scale, a warming of roughly 1.5 to 2°F since 1880 (a huge change for the planet) looks like a flat line.

    Truncating an axis can exaggerate a change; stretching it can hide one.

---

### the election poll

![](../image/bad-chart-8.jpg)

??? success "Reveal"

    **The slices don't match the labels.** "Yes" is 10% (53 votes), but it gets the big green slice. "No" is 90% (517 votes), but it gets the small red slice. The colours of the "10% / 90%" headline don't help either.

---

### violent crime

![](../image/bad-chart-9.jpg)

??? success "Reveal"

    **Time goes backwards.** The x-axis goes from April 2021 on the left to October 2018 on the right. Read left to right (as everyone does), it looks like concern is rising to 52%. In reality, it went *down* from 52% (2018) to 41% (2020), then back up to 48% (2021).

    The y-axis also starts at 35%, and the dates are not evenly spaced.

---

### spot the difference

Version A did a bad buzz (figure out why), so they change it for the Version B (still an issue not fixed):

=== "Version A"

    ![](../image/bad-chart-7-bis.jpg)

=== "Version B"

    ![](../image/bad-chart-7.jpg)

??? success "Reveal"

    **Y axis scale.** Version A has important inconsistencies between numbers and height of the bars. Version fixed most of those, but still has a problem with Zemmour.
