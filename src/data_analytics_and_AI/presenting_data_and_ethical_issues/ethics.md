---
icon: lucide/scale
---

## Fairness in data and AI

Fairness is about how a decision system distributes opportunities, errors, and burdens. A model can be accurate on average and still repeat unequal treatment, overlook a group, or make a flawed decision look objective.

## Cases that made fairness visible

These cases come from admissions, hiring, criminal justice, and public services. Each shows how a system's data, target, or oversight can matter as much as its algorithm.

```mermaid
flowchart LR
    A["1988 · St George's inquiry"] --> B["2016 · COMPAS analysis"] --> C["2018 · Amazon report"] --> D["2020 · SyRI ruling"]
```

<div class="grid cards" markdown>

-   **St George's admissions · 1973–86**

    A medical school built a program to imitate selectors' interview rankings. It later screened applications with lower weightings for women and ethnic minority applicants; a 1988 inquiry found direct racial discrimination. [Wikipedia article](https://en.wikipedia.org/wiki/Medical_School_Admissions:_Report_of_a_formal_investigation_into_St._George%27s_Hospital_Medical_School_(1988))

-   **COMPAS risk scores · 2016**

    A commercial tool estimated defendants' risk of reoffending. ProPublica examined Broward County scores against whether people were re-arrested within two years, prompting debate about which errors a fairness audit should compare. [ProPublica analysis](https://www.propublica.org/article/how-we-analyzed-the-compas-recidivism-algorithm)

-   **Amazon recruiting experiment · reported 2018**

    Developed from 2014 to 2017, the experimental resume ranker learned from a decade of mostly male applicants' resumes. Reuters reported it penalized some gender-coded terms. [Reuters report](https://www.investing.com/news/stock-market-news/amazon-scraps-secret-ai-recruiting-tool-that-showed-bias-against-women-1637988)

-   **SyRI risk profiling · 2020**

    The Dutch system linked public records to flag possible benefit, tax, or labor fraud for investigation. The court found the legal framework lacked adequate privacy protections and transparency. [Court judgment](https://www.escr-net.org/fr/wp-content/uploads/sites/3/2020/09/ecli_nl_rbdha_2020_1878.pdf)

</div>

## Follow a decision through the system

Fairness can be affected at every stage: the world shapes records, designers choose a target, a model produces a score, and institutions decide what to do with it. Outcomes can then change the next round of data.

```mermaid
flowchart LR
    conditions["Social conditions"] --> records["Recorded data"]
    coverage["Who is represented"] --> records
    records --> target["Target or label"] --> model["Model"] --> decision["Decision"] --> impact["People's options and outcomes"]
    impact -->|"shapes future records"| records
```

### A proxy can miss the goal

A health system wanted to offer extra care to patients with complex needs. Its algorithm predicted future health-care spending, using cost as a stand-in for need. Researchers found that Black patients with the same risk score were sicker on average, because Black patients with comparable needs had historically received less care and generated lower costs.

<figure>
  <img src="./ethics_visuals/health-proxy.svg" alt="At the top 3 percent risk threshold, Black patients made up 17.7 percent of those selected using a spending proxy and 46.5 percent after the proxy was corrected to better reflect health need." />
  <figcaption>Black share of selected patients at the top 3% risk threshold. The change follows a correction to the target, not a change to the threshold. <a href="https://www.ftc.gov/system/files/documents/public_events/1548288/privacycon-2020-ziad_obermeyer.pdf">Obermeyer et al., <em>Science</em>, 2019</a>.</figcaption>
</figure>

<div class="grid cards" markdown>

-   **Historical bias**

    Unequal access to care shaped the cost data the model learned from.

-   **Measurement bias**

    Spending measured service use, not health need. A larger sample would not fix that mismatch.

</div>

### The average can hide different errors

The COMPAS debate illustrates why a single accuracy score is not a fairness verdict. In ProPublica's Broward County analysis, the outcome was re-arrest within two years—not every offense or a complete measure of reoffending.

<figure>
  <img src="./ethics_visuals/compas-errors.svg" alt="In ProPublica's Broward County analysis, among people not re-arrested within two years, 45 percent of Black defendants and 23 percent of White defendants were labeled high risk. Among those re-arrested, 28 percent of Black defendants and 48 percent of White defendants were labeled low risk." />
  <figcaption>Two error rates reported in the analysis: false high-risk labels among people not re-arrested, and false low-risk labels among people re-arrested. The company and other researchers disputed which fairness comparison was most appropriate. <a href="https://www.propublica.org/article/how-we-analyzed-the-compas-recidivism-algorithm">ProPublica</a>; see also <a href="https://eitm.emory.edu/_includes/documents/Patty_Penn/Axiomatic/Chouldechova17.pdf">Chouldechova's analysis</a>.</figcaption>
</figure>

### Representation affects what a test can reveal

**Representation bias** occurs when a dataset leaves out people or conditions found in the system's actual use. Average performance can look strong while the system works poorly for groups that are underrepresented or poorly measured.

In *Gender Shades*, researchers tested three commercial systems that classified faces into binary gender categories. The systems made more errors for darker-skinned women than lighter-skinned men.

<figure>
  <img src="./ethics_visuals/gender-shades.svg" alt="Across three systems tested in 2018, error rates ranged from 20.8 to 34.7 percent for darker-skinned women and from 0 to 0.8 percent for lighter-skinned men." />
  <figcaption>Each range spans the three systems evaluated; it is not a confidence interval. The study also found that lighter-skinned people made up 79.6% of the IJB-A benchmark and 86.2% of Adience. Sample imbalance alone was not shown to cause the error gap, and binary gender classification is itself a design choice. <a href="https://proceedings.mlr.press/v81/buolamwini18a.html">Buolamwini and Gebru, 2018</a>.</figcaption>
</figure>

**Look closely:** What can subgroup error rates tell us? What would you still need to know about the people, images, labels, and intended use?

## Deployed systems can shape their next dataset

A recommender controls which items people see. If it treats clicks as pure evidence of preference but does not account for exposure, yesterday's ranking helps determine tomorrow's training data.

```mermaid
flowchart LR
    rank["Current ranking"] --> shown["Items shown"] --> clicks["Clicks and interactions"]
    preference["User preferences"] --> clicks
    clicks --> log["Training records"] --> update["Updated ranking"] --> shown
```

In simulations, Chaney, Stewart, and Engelhardt found that repeated recommendation and retraining increased the homogeneity of user behavior without corresponding gains in user utility. This is a result from their simulated settings, not every recommender. [Read the study](https://oar.princeton.edu/bitstream/88435/pr1zc2c/1/RecSystemsUtility.pdf).

<iframe class="ethics-exposure-explorer" title="Interactive illustration of how unequal exposure changes click totals" src="./ethics_visuals/exposure-bias-explorer.html" width="100%" height="560" style="border: 1px solid #d6dfeb; border-radius: 12px"></iframe>

Try moving group B from 50% to 20% of impressions. Compare its impression share and click share with its click rate. The example is synthetic; it isolates how exposure can shape a click log.

**Trace the loop:** Where would you record what was shown, not only what was clicked? What would you monitor besides clicks—exposure, variety, or usefulness across users and providers?

## Fairness measures answer different questions

No single measure answers every fairness question. Choose a lens that matches the decision and the harm, then examine whether its labels are meaningful.

<figure>
  <img src="./ethics_visuals/fairness-measures.svg" alt="Three schematic fairness lenses: compare selection rates across groups, compare false positive and false negative rates across groups, or check whether people with the same score have similar observed outcome rates." />
  <figcaption>Three common lenses. The diagrams are conceptual, not results from a dataset.</figcaption>
</figure>

<div class="grid cards" markdown>

-   **Selection-rate parity**

    Do groups receive an opportunity or resource at similar rates? This does not show whether needs or errors are similar.

-   **Error-rate parity**

    Are groups wrongly included or missed at similar rates? This depends on the validity of the outcome label.

-   **Calibration**

    Does the same score correspond to the same rate of the recorded outcome across groups? This does not guarantee similar error rates.

</div>

When outcome rates differ and predictions are imperfect, calibration and equal error rates can conflict. The choice depends on the decision, the consequences of each error, and the target's quality. [Kleinberg, Mullainathan, and Raghavan, 2017](https://drops.dagstuhl.de/entities/document/10.4230/LIPIcs.ITCS.2017.43).


## Make a small audit

Choose one case above. With a partner, trace one pathway through the diagram and annotate:

- Who or what is missing from the records?
- What does the target measure, and what should the decision support?
- Which group could bear a different kind of error?
- What evidence should be monitored after deployment?

Finish with one safeguard that helps affected people understand or challenge a decision. A fairness audit may require sensitive data to detect disparities; define the audit purpose, limit access, and set a retention period.

## Sources and further reading

- Historical and representation bias across the machine-learning life cycle: [Suresh and Guttag, 2021](https://dspace.mit.edu/handle/1721.1/143588).
- Privacy and transparency in the SyRI decision: [Hague District Court judgment, 2020](https://www.escr-net.org/fr/wp-content/uploads/sites/3/2020/09/ecli_nl_rbdha_2020_1878.pdf).
