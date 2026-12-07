---
icon: lucide/clipboard-check
---

## Overview

Your final grade combines two assessments, and **both happen during the last session of the course**.

| Assessment | Format | Weight |
| --- | --- | --- |
| Final quiz | Individual, written, 1 hour | **60%** |
| Group project | Group presentation, 10 to 15 minutes | **40%** |

```mermaid
flowchart LR
    accTitle: The final session
    accDescr: The one-hour final quiz is followed by time to finish presentations, then group presentations lasting ten to fifteen minutes per group.
    A["Final quiz<br/>1 hour"] --> B["Time to finish<br/>your presentation"] --> C["Group presentations<br/>10 to 15 min per group"]
```

## Final quiz

The quiz is individual and lasts **1 hour**. It covers everything we saw during the course: definitions of data and AI, preparing data, analyzing data, text mining, presenting data and ethical issues.

=== "Part 1: multiple-choice questions"

    - 30 minutes
    - Only one answer is right for each question
    - Checks that you understand the key concepts and know which method fits which situation

=== "Part 2: open questions"

    - 30 minutes
    - You get a business problem and explain how you would solve it with data
    - A good answer is structured and concrete: what data, what method, how to evaluate it, what the business can do with the result, and what the risks or limits are

!!! tip "How to prepare"

    Questions will **not** be about writing, reading or explaining code. Focus on understanding **why** and **when** we use each method, and on applying the course to real business situations.

    **Tip**: send links to the course lessons to ChatGPT (or an equivalent tool) and ask it to create quiz questions for you.

!!! warning "Rules during the quiz"

    **No laptop, phone or any other material is allowed** during the quiz. Any form of cheating automatically results in a grade of **0**.

    Don't worry though: the goal is **not** to make the quiz hard or to trick you. If you followed the course and did the exercises, you'll be fine.

## Group project

Each group **picks one** of the [four datasets below](#choose-your-dataset), each with a set of business goals and questions. Your job is to present how you would use this data to reach those goals and solve the problems you're given.

I expect a convincing, well-argued plan, backed by what you can actually see in the data.

### Rules

- Groups of **2 to 5 students**
- The presentation is in **English**
- It lasts **10 to 15 minutes** per group
- **Every member of the group must speak** during the presentation, at least a little
- I may ask you a few **questions at the end** of your presentation
- **Send the slides by email** (ideally in PDF format), with the **full name of every member of the group** in the email, whenever you want, as long as it's **before the very end of the last session**

```sh
joseph.barbier@kedgebs.com
```

> You can use AI tools for this project, but **you must understand and be able to explain everything you present**. During questions, "ChatGPT did it" is not an answer, and it will count against your grade.

!!! success "Back your claims with real data"

    It would be great if your presentation is based on **things you actually did with the data**, for example:

    - charts you made
    - calculations you ran
    - experiments you tried
    - machine learning models you trained, **even if they didn't work**

    I don't expect a perfect output. I'm looking for proof that you **understood the problem**, **explored the data**, and came up with **insights and next steps**. Explaining why something didn't work is just as valuable as showing something that did.

### What a good presentation covers

- **Understanding the problem**: What are the business goals? Why do they matter? What questions do you need to answer?

- **Understanding the data**: What is in the dataset? What is its quality? What is missing, and what would you need to clean or prepare?

- **Your approach**: Which methods would you use (prediction, classification, text mining, visualization...) and why are they a good fit for each goal?

- **Results and recommendations**: What can you already show from the data? What would you recommend to the company, and how would you measure success?

- **Limits and ethical issues**: What are the risks of your approach? Think about data quality, privacy, bias and fairness.

### Choose your dataset

Each group picks **one** of the four datasets below. Each one comes with a short business context and a few questions the company wants answered. Your presentation should answer them using the data. You don't have to answer every question with a machine learning model. Charts, simple calculations and well-argued recommendations count just as much.

**Choose one of the following datasets and its questions:**

=== "fashion e-commerce"

    **Maison Vey** sells clothes, shoes and accessories online in five European countries. Returns are free, and the returns rate keeps growing. Each return costs the company **€9** (shipping and handling), and the gross margin on a sold item is **55%** of its price.

    !!! question "Business questions"

        - Which products, customers or situations lead to the most returns?
        - Why do customers return items? What could the company change to reduce returns?
        - Can we predict whether an item will be returned at the time of the order? How would we use that prediction?
        - Should returns stay free for everyone?

    <csv-table src="../data/group_project/fashion_returns/order_lines.csv" caption="order_lines.csv: one row per item ordered" page-size="5" download="order_lines.csv"></csv-table>

    <csv-table src="../data/group_project/fashion_returns/customers.csv" caption="customers.csv: one row per customer" page-size="5" download="customers.csv"></csv-table>

    ??? abstract "Data dictionary"

        | Column | Description |
        | --- | --- |
        | `line_id` | Unique ID of the order line |
        | `order_id` | Order ID, an order can contain several items |
        | `customer_id` | Customer ID, links to `customers.csv` |
        | `order_date` | Date of the order |
        | `channel` | `app` or `website` |
        | `product_name`, `category`, `size` | Product ordered |
        | `unit_price` | Price of the item before discount, in euros |
        | `discount_rate` | Discount applied to the order |
        | `delivery_days` | Number of days between order and delivery |
        | `returned` | `1` if the item was returned |
        | `return_comment` | Comment left by the customer when returning the item |
        | `age`, `country` | Customer information |
        | `loyalty_member` | `1` if the customer is in the loyalty program |
        | `signup_date` | Date the customer created their account |

=== "fitness app"

    **Moova** is a fitness app sold as a subscription: **€12.99 per month**, or **€89.99 per year** (about €7.49 per month). This year, the marketing team ran a **SUMMER50** promotion (50% off the first three months) on social media. Management is worried about the number of users cancelling.

    !!! question "Business questions"

        - Which users are likely to cancel next month? Can we spot them early?
        - What do users who stay do differently from users who leave?
        - Did the SUMMER50 campaign bring valuable users? Should it be repeated?
        - What are users saying in their app store reviews, and what should the product team fix first?

    <csv-table src="../data/group_project/fitness_app/users.csv" caption="users.csv: one row per user" page-size="5" download="users.csv"></csv-table>

    <csv-table src="../data/group_project/fitness_app/app_reviews.csv" caption="app_reviews.csv: one row per app store review" page-size="5" download="app_reviews.csv"></csv-table>

    ??? abstract "Data dictionary"

        | Column | Description |
        | --- | --- |
        | `user_id` | Unique ID of the user |
        | `signup_date` | Date the user subscribed |
        | `age`, `gender` | User information |
        | `acquisition_channel` | How the user found the app |
        | `device`, `app_version` | Phone system and app version used |
        | `plan`, `monthly_price_eur` | Subscription plan and its monthly price |
        | `signup_promo` | Promotion used when subscribing |
        | `first_week_sessions` | Number of workouts during the first week |
        | `workouts_last_30d` | Number of workouts during the last 30 days |
        | `avg_workout_minutes` | Average workout length |
        | `uses_training_plans`, `uses_social_challenges`, `uses_nutrition_tracker` | `1` if the user uses this feature |
        | `wearable_connected` | `1` if a smartwatch or fitness tracker is connected |
        | `resting_heart_rate` | Resting heart rate measured by the wearable |
        | `push_notifications` | `1` if notifications are enabled |
        | `support_tickets` | Number of messages sent to customer support |
        | `cancellation_reason` | Reason given in the cancellation form |
        | `churned_next_month` | `1` if the user cancelled the following month |
        | `review_date`, `rating`, `review_text` | App store review (in `app_reviews.csv`) |

=== "telemarketing campaign"

    **Banque Orée** is a retail bank launching **Livret Horizon**, a new savings account. Its call center phoned clients to offer it. Each call costs **€4**, and each new subscription brings an estimated **€40** of value to the bank. The bank will run the same campaign again next year.

    !!! question "Business questions"

        - Which clients are most likely to subscribe?
        - When and how should we contact them (time of day, channel, number of calls)?
        - Who should we call next year to make the campaign profitable, and how much would we earn?
        - Are there clients we should **not** call, even if they're likely to say yes?

    <csv-table src="../data/group_project/bank_telemarketing/clients.csv" caption="clients.csv: one row per client contacted" page-size="5" download="clients.csv"></csv-table>

    <csv-table src="../data/group_project/bank_telemarketing/calls.csv" caption="calls.csv: one row per call made by the call center" page-size="5" download="calls.csv"></csv-table>

    ??? abstract "Data dictionary"

        | Column | Description |
        | --- | --- |
        | `client_id` | Unique ID of the client, links the two tables |
        | `age`, `job`, `marital_status`, `education` | Client information |
        | `balance_eur` | Average balance on the client's account |
        | `has_mortgage`, `has_personal_loan` | `1` if the client has this type of loan |
        | `uses_digital_banking` | `1` if the client uses the bank's app or website |
        | `phone_type` | `mobile` or `landline` |
        | `previous_campaign_contacts` | Number of calls during previous campaigns |
        | `previous_outcome` | Result of the previous campaign for this client |
        | `call_id` | Unique ID of the call |
        | `call_datetime` | Date and time of the call |
        | `call_duration_sec` | Duration of the call, in seconds |
        | `outcome` | Result of the call: `no_answer`, `callback`, `refused` or `subscribed` |
        | `agent_notes` | Notes written by the agent after the call |

=== "food delivery platform"

    **Gourmo** connects restaurants, riders and customers in a mid-sized city. The average rating keeps going down, and some restaurants threaten to leave the platform. Gourmo earns a commission on every order.

    !!! question "Business questions"

        - What drives bad ratings? Is it the food, the delivery, or something else?
        - Where and when are deliveries late, and what could Gourmo do about it?
        - Which restaurants should Gourmo help, promote, or remove?
        - What does the data say about the working conditions of riders?

    <csv-table src="../data/group_project/food_delivery/orders.csv" caption="orders.csv: one row per order" page-size="5" download="orders.csv"></csv-table>

    <csv-table src="../data/group_project/food_delivery/restaurants.csv" caption="restaurants.csv: one row per restaurant" page-size="5" download="restaurants.csv"></csv-table>

    ??? abstract "Data dictionary"

        | Column | Description |
        | --- | --- |
        | `order_id` | Unique ID of the order |
        | `order_datetime` | Date and time of the order |
        | `restaurant_id` | Restaurant ID, links to `restaurants.csv` |
        | `customer_zone` | Area of the city where the order was delivered |
        | `distance_km` | Distance between the restaurant and the customer |
        | `weather` | Weather at the time of the order |
        | `rider_id`, `rider_vehicle` | Rider who delivered the order |
        | `order_value_eur` | Value of the order |
        | `promo_used` | `1` if the customer used a promo code |
        | `promised_minutes` | Delivery time shown to the customer when ordering |
        | `delivery_minutes` | Actual delivery time |
        | `rating` | Rating given by the customer, from 1 to 5 |
        | `comment` | Comment left by the customer |
        | `restaurant_name`, `cuisine`, `zone` | Restaurant information |
        | `avg_prep_minutes` | Average time to prepare an order |
        | `commission_rate` | Share of the order value kept by Gourmo |
        | `months_on_platform` | How long the restaurant has been on Gourmo |
        | `is_promoted` | `1` if the restaurant pays to appear at the top of the app |
