doc:
    uv run zensical serve

app:
    uv run streamlit run src/data_analytics_and_AI/analyzing_data/predict.py

typst:
    typst compile --input seed="$(od -An -N4 -tu4 /dev/urandom | tr -d ' ')" src/data_analytics_and_AI/final_assessment.typ
