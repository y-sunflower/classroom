---
icon: lucide/list-checks
---

# Assessment answers

Each assessment contains a selection of these questions in a different order. Find the question to check its answer.

## Multiple-choice questions

!!! note "Which description best fits *smart data*?"

    Data prepared and contextualised for a specific decision

!!! note "A company wants to predict next month's customer spending. What kind of task is this?"

    Regression

!!! note "In a churn prediction project, which is the target?"

    Whether the customer churns

!!! note "Why keep a test set separate when training a predictive model?"

    To evaluate performance on examples not used for fitting

!!! note "A model performs very well on training examples but poorly on new examples. This is most likely..."

    overfitting

!!! note "A dataset has many more non-churners than churners. Which statement about model accuracy is most useful?"

    A model predicting no churn for everyone may still have high accuracy

!!! note "A retention campaign is cheap, and missing a likely-to-churn customer is costly. Which metric should receive particular attention?"

    Recall

!!! note "What usually happens when the probability threshold for a purchase campaign is raised?"

    Fewer customers are selected, generally with higher predicted likelihood

!!! note "What is a reason for making charts?"

    Summary statistics can hide important patterns in the data

    Also accepted: Different datasets with the same mean produce the same chart

!!! note "A product review says, 'Great, another broken bottle.' Why might a simple positive/negative word counter fail?"

    It may miss context such as sarcasm

!!! note "What does a basic bag-of-words representation usually lose?"

    The order of words

!!! note "When evaluating a text classifier, why should the vocabulary be learned from training reviews only?"

    To keep test information out of model fitting

!!! note "Which choice is an example of structured data?"

    A table of orders with date, price, and product columns

!!! note "A customer field is missing because some customers chose not to disclose it. What should an analyst do first?"

    Consider why it is missing and how that affects the analysis

!!! note "A team plans to use sensitive customer data for personalised offers. What is the best next step?"

    Check privacy, consent, potential bias, and explain the use

!!! note "X has 200 rows and 5 feature columns. A split assigns 20% of the rows to the test set. What are the dimensions of X_test?"

    40 rows and 5 columns

!!! note "An order dataset contains an unusually large purchase amount. What is the best first response?"

    Check the source and context before deciding whether it is an error

!!! note "You need to show managers how weekly sales change throughout the year. Which chart is most suitable?"

    A line chart

    Also accepted: a bar chart

!!! note "A retailer wants to understand whether transit disruptions affect store sales. Which data combination is most relevant?"

    Internal sales records and external transit disruption data

!!! note "Why can an LLM generate text offline?"

    Its trained parameters can be stored and run locally with sufficient hardware

!!! note "How does an LLM typically generate a text response?"

    It repeatedly predicts a distribution over the next token and selects one

!!! note "A sales table contains the same transaction twice. What should an analyst do?"

    Look for confirmed duplicates

!!! note "What is Polars?"

    A Python package that lets you read, transform, and analyse data

!!! note "What distinguishes missing at random (MAR) from missing completely at random (MCAR)?"

    MAR can depend on observed values; MCAR depends on neither observed nor missing values

!!! note "What does recall measure in a churn classifier?"

    The share of actual churners predicted to churn

!!! note "What does precision measure in a churn classifier?"

    The share of predicted churners who actually churn

!!! note "A spending model has a mean absolute error of €12. What does this mean?"

    Predictions differ from actual spending by €12 on average in absolute terms

!!! note "What is a useful baseline for evaluating a predictive model?"

    A simple rule, such as predicting the training-set mean for every spending estimate

!!! note "5% of customers churn. A classifier has 95% accuracy on this population. How should its usefulness be judged from these figures alone?"

    Impossible to tell: we need the types of errors and their business costs

## Open-response questions

!!! example "Reducing customer churn"

    Use whether a customer churns as the target and customer characteristics, subscription history, usage, or support contacts as possible features. Clean the data, avoid using information that would not be available at prediction time, and evaluate on a separate test set. Consider recall and precision alongside campaign costs. Manage risks such as privacy or biased treatment of customers.

!!! example "Understanding customer dissatisfaction"

    Clean and explore the reviews, then group recurring words or topics and check example reviews for context. Present the main problems with counts and charts, and recommend an action addressing a frequent or serious issue. Reviews may not represent all customers, and methods can miss context such as sarcasm.
