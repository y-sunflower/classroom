---
icon: lucide/chart-column-increasing
---


Fairness in data/AI is about how a decision system distributes opportunities, errors, and burdens. A model can be accurate on average and still repeat unequal treatment, overlook a group, or make a flawed decision look objective.

## Cases that made fairness visible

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

## Feedback loops

```mermaid
flowchart LR
    accTitle: Feedback loops in decision systems
    accDescr: Social conditions and representation shape recorded data. Labels train models, models inform decisions, and decisions change people’s opportunities and future records.
    conditions["Social conditions"] --> records["Recorded data"]
    coverage["Who is represented"] --> records
    records --> target["Target or label"] --> model["Model"] --> decision["Decision"] --> impact["People's options and outcomes"]
    impact -->|"shapes future records"| records
```

### proxy ≠ goal

[Obermeyer et al.](https://www.ftc.gov/system/files/documents/public_events/1548288/privacycon-2020-ziad_obermeyer.pdf) studied **6,079 Black patients and 43,539 White patients** at an academic hospital during 2013–2015. The care-management algorithm predicted **future spending** to identify complex health needs.

At the 97th-percentile score, the threshold for automatic program identification:

| Measured health need | Black patients | White patients |
| --- | --- | --- |
| Average number of active chronic conditions | 4.8 | 3.8 |

Black patients had **26.3% more chronic conditions at the same score**. For the same number of conditions, their annual spending averaged $1,801 less. Predicting spending understated their health needs.


### Representation affects what a test can reveal

**Representation bias** occurs when a dataset poorly represents people or conditions found in actual use. In *Gender Shades* (2018), [Buolamwini and Gebru](https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf) measured skin-type representation in existing benchmarks and created the **Pilot Parliaments Benchmark (PPB)** with 1,270 people.

They tested three commercial systems on PPB. Each predicted binary gender labels from face images. The reported **error rates** were:

| Group | Microsoft | Face++ | IBM |
| --- | --- | --- | --- |
| Overall | 6.3% | 10.0% | 12.1% |
| Darker-skinned women | 20.8% | 34.5% | 34.7% |
| Darker-skinned men | 6.0% | 0.7% | 12.0% |
| Lighter-skinned women | 1.7% | 9.8% | 7.1% |
| Lighter-skinned men | 0.0% | 0.8% | 0.3% |

