---
icon: lucide/chart-column-increasing
---

## Why do we make charts?

![Anscombe's quartet: four scatter plots with different patterns and similar regression lines.](../image/anscombe.png)

Later expanded:

![The Datasaurus dozen: thirteen scatter plots with similar summary statistics and different shapes.](../image/datasaurus.png)

## Detecting bad charts

!!! question "Try it yourself"

    Each image below is a real chart published by a newspaper, a TV channel or a media outlet. For each one:

    - Look at it and figure out what's wrong with it.
    - Check your answer by opening the **Reveal** block.

### The survey pie
![Pie chart asking what the best part was: yes 73%, no 28%; the 73% slice occupies about a quarter of the pie.](../image/bad-chart-2.webp)

??? success "Reveal"

    Pretty much everything:

    - The question asks *what* the best part was, but the answers are "yes" and "no".
    - 73% + 28% = 101%.
    - The "73%" slice takes up only a quarter of the pie.

---

### The growth comparison
![Bar chart comparing 2011 and 2013, with a vertical axis starting at 155,000; the 2013 bar appears almost four times taller.](../image/bad-chart-1.webp)

??? success "Reveal"

    **Truncated y-axis.** The axis starts at 155,000 instead of 0. The increase from 2011 to 2013 is about 16%, but the 2013 bar looks almost four times taller than the 2011 one.

---

### The tilted pie
![Tilted 3D pie: never 29%, every few months 42%, every few weeks 19%; front and back slices appear disproportionately sized.](../image/bad-chart-3.webp)

??? success "Reveal"

    **3D distortion.** The tilt makes slices at the front look bigger and slices at the back look smaller. "Never" (29%) looks about as big as "Every few months" (42%), and "Every few weeks" (19%) looks tiny. A flat bar chart would make the comparison easy.

---

### Gun deaths
![Florida gun deaths chart with zero at the top and larger values below; deaths rise from about 520 to over 800 after 2005.](../image/bad-chart-4.webp)

??? success "Reveal"

    **The y-axis is upside down**: 0 is at the top. At first glance, it looks like gun deaths dropped after the "Stand Your Ground" law in 2005, when they actually went up sharply (from about 520 to over 800).

    The designer meant the red area to look like dripping blood. It's a good example of an artistic choice that ends up misleading most readers.

---

### Years in a pie
![Pie chart with three slices representing different years, totalling 128%, and a margin of error in place of a source.](../image/bad-chart-5.webp)

??? success "Reveal"

    **A pie chart for something that isn't a part of a whole.** The three slices are three different years, and they add up to 128%. This is an evolution over time, so a line or bar chart would be the right choice. Also, "MOE +/- 4%" (margin of error) is not a source.

---

### Global temperatures
![Global average temperature since 1880 on a vertical axis from −10°F to 110°F, making the trend appear almost flat.](../image/bad-chart-6.jpg)

??? success "Reveal"

    **An absurdly wide y-axis.** It goes from -10°F to 110°F, a range that makes sense for daily weather, not for the *global average* temperature. On that scale, a warming of roughly 1.5 to 2°F since 1880 (a huge change for the planet) looks like a flat line.

    Truncating an axis can exaggerate a change; stretching it can hide one.

---

### The voting poll
![Poll pie chart: yes 10% (53 votes) gets the large green slice; no 90% (517 votes) gets the small red slice.](../image/bad-chart-8.jpg)

??? success "Reveal"

    **The slices don't match the labels.** "Yes" is 10% (53 votes), but it gets the big green slice. "No" is 90% (517 votes), but it gets the small red slice. The colours of the "10% / 90%" headline don't help either.

---

### Concern over time
![Chart of concern over time: April 2021 (48%) is on the left, 2020 (41%) in the middle, and October 2018 (52%) on the right; the vertical axis starts at 35%.](../image/bad-chart-9.jpg)

??? success "Reveal"

    **Time goes backwards.** The x-axis goes from April 2021 on the left to October 2018 on the right. Read left to right (as readers usually do in English), it looks like concern is rising to 52%. In reality, it went *down* from 52% (2018) to 41% (2020), then back up to 48% (2021).

    The y-axis also starts at 35%, and the dates are not evenly spaced.

---

### Candidate polling
Version A got bad publicity (figure out why), so they changed it to version B (which still has an issue):

=== "Version A"

    ![Version A of a candidate polling bar chart. Bar heights do not consistently match their labelled percentages.](../image/bad-chart-7-bis.jpg)

=== "Version B"

    ![Version B of the candidate polling bar chart. Most bar heights have been corrected; the bar for Zemmour still does not match its percentage.](../image/bad-chart-7.jpg)

??? success "Reveal"

    **Y-axis scale.** Version A has major inconsistencies between the numbers and the heights of the bars. Version B fixed most of those, but still has a problem with Zemmour.
