doc:
    uv run zensical serve

app:
    uv run streamlit run src/data_analytics_and_AI/analyzing_data/predict.py

typst:
    typst compile src/data_analytics_and_AI/group_project.typ
    typst compile src/data_analytics_and_AI/final_assessment.typ
