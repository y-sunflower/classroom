---
icon: lucide/brain-circuit
---

## Question to model

In marketing, many questions look like this:

- which customers are the most likely to churn?
- which products should we suggest to customers?
- who should we target for our ad campaign?

In data / machine learning, those problems can be (partially?) solved using **prediction techniques**, especially with machine learning models. Those models look for patterns in examples, and for this we need:

- **Target**: the thing we want the model to predict: probability of churn, expected spend, etc
- **Features**: anything that can help us predict our target: time since subscribing, age, buying behaviors, etc

!!! important

    In all of the examples below, all visualizations are in 2D (or 3D), because otherwise we wouldn't be able to represent them. This means that we only have 1 or 2 features, but keep in mind that in the real world we often use many more features.

## Linear regression

Linear regression is the simplest machine learning model. It uses a line to estimate a **number**.

=== "Playground"

    <iframe title="Linear regression playground" src="./playgrounds/linear-regression.html" width="100%" height="620" style="border: none"></iframe>

=== "How it works"

    Each dot represents a customer's age and monthly spending. The model finds a straight line that stays close to the examples, then uses that line to estimate spending for a new customer.

    ``` mermaid
    graph LR
        accTitle: Linear regression
        accDescr: Past customers define a straight-line trend. A new customer’s age is used with that trend to estimate monthly spending.
      examples[Past customers] --> line[Find the trend in a straight line]
      age[New customer's age] --> line
      line --> estimate[Estimated monthly spending]
    ```

> R² (R squared): proportion of the variation in the **target** that is predictable from the **features**. Higher is better.

### Exercise

Use the linear regression playground to add noise to the examples. Compare the fitted line and R² before and after adding noise. In which version would you trust the spending predictions more, and why?

??? question "Answer"

    <span class="answer"><strong>Answer: trust the predictions with less noise more.</strong> With less noise, the points stay closer to the fitted line and R² is usually higher. Adding noise spreads the points around the trend and usually lowers R², even if the fitted line keeps a similar slope. Individual spending predictions become less precise.</span>

## Train-test split

When we create a model, we need to find a way to **evaluate** it. Let's say we have a model that predicts the ==spending of a customer next month==. We use that model every month to know how much money we expect to make.

> How can we know whether that value is accurate or not?

For this, we often **split our dataset into 2 sets**: a training set and a test set.

<iframe title="Train and test split animation" src="./playgrounds/train-test-split.html" width="100%" height="620" style="border: none"></iframe>

## Logistic regression

Estimate the probability of one of two outcomes, such as a <span class="blue">purchase</span> or <span class="orange">no purchase</span>. The threshold controls when a probability becomes a positive prediction.

=== "Playground"

    <iframe title="Logistic regression playground" src="./playgrounds/logistic-regression.html" width="100%" height="620" style="border: none"></iframe>

=== "How it works"

    The model learns which customer traits tend to go with a purchase, then estimates a purchase probability for each new customer. A threshold turns that probability into a yes-or-no prediction. A lower threshold reaches more people, while a higher one focuses on the most likely buyers.

    ``` mermaid
    graph LR
        accTitle: Logistic regression
        accDescr: Past behaviour and purchases teach purchase patterns. New customer behaviour gives a purchase probability. Customers above the campaign threshold are included; others are left out.
      history[Past customer behavior and purchases] --> model[Learn purchase patterns]
      customer[New customer's behavior] --> model
      model --> probability[Estimated purchase probability]
      probability --> threshold{Above the campaign threshold?}
      threshold -->|Yes| target[Include in campaign]
      threshold -->|No| skip[Do not include]
    ```

### Exercise

Use the logistic regression playground to compare thresholds of 0.3, 0.5, and 0.7. For each threshold, note how many customers are selected and how many of them actually purchased. Which threshold would you choose if contacting a customer is expensive? Explain your choice.

??? question "Answer"

    <span class="answer"><strong>Answer: a threshold of 0.7 is a reasonable starting point when contact is expensive.</strong> Raising the threshold selects fewer customers, keeping only those with higher predicted purchase probabilities. The aim is to spend less on contacting people who will not purchase, although we also miss some buyers.</span>

## Decision trees

A tree asks a sequence of simple questions about the features. Greater depth can capture more detail, but can also fit noise in the examples.

=== "Playground"

    <iframe title="Decision tree playground" src="./playgrounds/decision-tree.html" width="100%" height="620" style="border: none"></iframe>

=== "How it works"

    At each decision point, or **node** :material-information-outline:{ title="A point where the tree asks a question and splits the examples." }, the tree tries possible cutoffs on its features (such as fewer or more product visits). It chooses a cutoff that leaves the resulting groups with less mixing between purchasers and non-purchasers, and then repeats the process inside each group.

    A group where the tree stops asking questions is a **leaf** :material-information-outline:{ title="The final group at the end of a branch, where the tree makes a prediction." }. It predicts the purchase probability from the share of training customers in that group who purchased.

    The **maximum depth** :material-information-outline:{ title="The most questions allowed between the top of the tree and a prediction." } sets how many questions can appear along a path from the top of the tree to a leaf. The **minimum examples per group** :material-information-outline:{ title="The smallest number of training examples allowed on either side of a split." } sets how many training customers each side of a split must contain. A group stops splitting when it reaches the depth limit, contains only one outcome, or cannot be divided while keeping the minimum examples on both sides.

    ``` mermaid
    graph TD
        accTitle: Decision tree
        accDescr: A product-page visit leads to a question about recent email opens. Opening an email makes a purchase more likely; no visit makes it less likely.
      start{Visited the product page?}
      start -->|Yes| email{Opened a recent email?}
      start -->|No| unlikely[Less likely to purchase]
      email -->|Yes| likely[More likely to purchase]
      email -->|No| unsure[Less likely to purchase]
      classDef leaf fill:#e4f3e8,stroke:#3a7d44,color:#1f3d23,stroke-width:2px
      class unlikely,likely,unsure leaf
    ```

## Random forests

A forest combines predictions from many decision trees trained on slightly different samples. Compare a small forest with a larger one and change how deep each tree can grow.

=== "Playground"

    <iframe title="Random forest playground" src="./playgrounds/random-forest.html" width="100%" height="620" style="border: none"></iframe>

=== "How it works"

    A random forest builds many decision trees, each using a slightly different sample of customers. The trees each make a prediction, and the forest combines their votes. This makes the result less dependent on the quirks of any one tree.

    ``` mermaid
    graph LR
        accTitle: Random forest
        accDescr: Different customer samples train separate trees. The combined votes give the forest prediction.
      customers[Past customers] --> sample1[Sample of customers]
      customers --> sample2[Another sample]
      customers --> sample3[Another sample]
      sample1 --> tree1[Tree 1 vote]
      sample2 --> tree2[Tree 2 vote]
      sample3 --> tree3[Tree 3 vote]
      tree1 --> combine[Combine the votes]
      tree2 --> combine
      tree3 --> combine
      combine --> prediction[Forest prediction]
    ```

## K-nearest neighbors

K-nearest neighbors looks at the most similar examples nearby. Change the number of neighbors and click the chart to ask the model about a new point.

=== "Playground"

    <iframe title="K-nearest neighbors playground" src="./playgrounds/k-nearest-neighbors.html" width="100%" height="620" style="border: none"></iframe>

=== "How it works"

    **K** :material-information-outline:{ title="The number of nearest examples used to make one prediction." } is the number of nearby examples used to make a prediction. When you click the chart, the model measures the straight-line distance from that point to the plotted examples and selects the K closest. It estimates the purchase likelihood from the share of those neighbors who purchased. For example, with K = 7, if 5 of the neighbors purchased, the estimate is 5 out of 7, or about 71%.

    A small K makes the prediction depend on a very local group, so one unusual example can change it. A larger K includes a wider neighborhood and tends to make predictions smoother, though examples farther away can influence the result. The playground lets you compare odd values from 1 to 31; odd values avoid a tied vote between two outcomes.

    ``` mermaid
    graph LR
        accTitle: K-nearest neighbors
        accDescr: Find the K closest past customers. If five of seven purchased, the purchase likelihood is about 71%.
      new[New customer] --> find[Find K closest examples]
      past[Past customers and their purchases] --> find
      find --> neighbors[Example: K = 7; 5 purchased, 2 did not]
      neighbors --> vote[Purchase likelihood: 5 out of 7]
      vote --> prediction[About 71%]
    ```

### Exercise

Use the K-nearest neighbors playground to predict the same point with K = 1, K = 7, and K = 15. Which result changes the most when you move the point slightly, and what does that tell you about the choice of K?

??? question "Answer"

    <span class="answer"><strong>Answer: K = 1 is usually the most sensitive to a small move.</strong> Its purchase likelihood is either 0% or 100%, depending on the single closest example, so moving across a boundary can flip the prediction completely. With K = 7 or K = 15, the likelihood is the share of purchasers among those neighbors; replacing one neighbor has a smaller effect. Your exact values depend on the point you choose. Larger K usually makes predictions smoother, but can blur useful local patterns, so compare values on new data before choosing.</span>

## Underfitting and overfitting

A model should learn patterns that also work for **new examples**. This ability is called ==generalization==. Fitting the training data very closely does not guarantee good predictions for new customers.

<iframe title="Visual comparison of underfitting, a good fit, and overfitting" src="./fitting-comparison.html" width="100%" height="470" style="border: none"></iframe>


## Exercises

For each of the five cases below, decide whether the evidence suggests **underfitting**, **overfitting**, or a **good fit (normal)**. Identify the clue that supports your answer before selecting it.

<iframe title="Five exercises to diagnose underfitting, overfitting, and a good fit" src="./fit-diagnosis.html" width="100%" height="850" style="border: none"></iframe>
