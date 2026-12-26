# GameScope
## A closer look at what players think.
GameScope is a full-stack game review analytics platform that uses machine learning and natural language processing to analyze player reviews and identify sentiment. The platform allows users to explore games I have contributed to, submit reviews, and view sentiment insights through an interactive dashboard.

The goal of GameScope is to make player feedback easier to understand for developers by transforming written reviews into meaningful insights about gaming experiences.

**Public Status:** In Development  
**Public Deployment:** Planned  

## Features  
### Game Discovery  

* Browse a collection of featured game projects.
* View game descriptions, genres, platforms, release dates, and team information.
* Explore individual game details and community reviews.

### Review Submission and Sentiment Analysis

* Submit written reviews for featured games. 
* Automatically classify reviews as positive, negative, or neutral.
* Generate confidence scores for sentiment predictions.

### Community Reviews
* Retrieve and browse submitted reviews.
* Filter reviews by sentiment.
* Navigate reviews through pagination.

### Analytics Dashboard
* View overall review statistics.
* Explore sentiment distribution across games. 
* Track trends over time.
* View recent reviews.
* Export review data to CSV.

### Private Dashboard
* Session-based authentication.
* Protected analytics endpoints.
* Persistent login sessions across page refreshes.

## Screenshots

### Home and Game Discovery

The GameScope homepage features highlighted games, a searchable game library, and an overview of the project.

![GameScope Home Page](screenshots/home1.png)

![Game Library and About Section](screenshots/home2.png)

### Game Details and Community Reviews

Explore individual game pages, game information, and community-submitted reviews with machine learning-powered sentiment predictions.

![Mouse Game Details](screenshots/game-details.png)

![Monkey Atoll Details](screenshots/game-details2.png)

![Community Reviews and Sentiment Analysis](screenshots/community-reviews.png)

### Analytics Dashboard

The analytics dashboard provides insights into player sentiment, review activity, prediction confidence, and sentiment trends over time.

![Analytics Overview](screenshots/analytics-overview.png)

![Sentiment Trends Over Time](screenshots/sentiment-over-time.png)

![Analytics Dashboard Details](screenshots/analytics-details.png)

## Technology Stack
| **Category** | **Technologies** |
| --- | --- |
| Frontend| React, Vite, JavaScript, CSS |
| Backend | Python, FastAPI, SQLAlchemy |
| Database | SQLite |
| Machine Learning | scikit-learn, NLTK |
| Data Processing | Pandas, NumPy | 
| Text processing | TF-IDF Vectorization |
| Classification | Logistic Regression |
| Data Visualization | Recharts |
| Model Persistence | Joblib |
| Development Tools | Git, GitHub, PowerShell, Swagger UI |

## Machine Learning 
GameScope uses a machine-learning pipeline to analyze written game reviews.  
The current sentiment classification model uses:
* TF-IDF Vectorization: Converts review text into numerical features.  
* Bigrams: Captures individual words and two-word combinations to help identify context.
* Logistic Regression: Predicts the sentiment category of a review.
* Balanced Class Weights: Helps account for differences in sentiment-class representation during training.  

The model produces a sentiment classification and confidence score for each submitted review.  
    
The machine-learning model and TF-IDF vectorizer are saved locally and loaded by the FastAPI backend.

## Project Architecture 
GameScope uses a frontend/backend architecture.
```text
game-review-sentiment-analysis/  
|  
|-- api/  
|   |-- routes/  
|   |   |-- analytics.py  
|   |   |-- reviews.py  
|   |-- auth.py  
|   |-- main.py  
|  
|-- database/  
|   |-- database.py  
|   |-- models.py  
|  
|-- frontend/  
|   |-- public/  
|   |   |-- images/  
|   |-- src/  
|   |   |-- components/  
|   |   |-- pages/  
|   |   |-- services/  
|   |   |-- data/  
|   |   |-- App.jsx  
|   |   |-- App.css  
|   |   |-- index.css  
|   |   |-- main.jsx  
|  
|-- models/  
|   |-- sentiment_model.pkl  
|   |-- tfidf_vectorizer.pkl  
|  
|-- results/  
|   |-- model_metrics.json  
|   |-- top_negative_features.csv  
|   |-- top_positive_features.csv  
|  
|-- src/  
|   |-- preprocessing.py  
|   |-- train.py  
|  
|-- .gitignore  
|-- README.md  
|-- requirements.txt  
|-- sample_reviews.py  
|-- test_prediction.py  
```

*This is a simplified overview of the project's main directories*

## Featured Game Projects
GameScope currently showcases three game-development projects that I contributed to as part of collaborative teams.  
| **Game** | **Development Platform** | **Description** |
| --- | --- | --- |
| Mouse Game | Unity | 3D puzzle adventure game |
| Monkey Atoll | GameMaker | 2D pixel-art exploration game |
| Pesky Neighbors | GameMaker | 2D platformer | 

## Future Goals
The following features are planned for future development.
### Public Deployment
* Deploy the frontend and FastAPI backend.
* Configure production database hosting and persistent storage.
* Implement production-ready security and environment configuration.

### Browser-Playable Games
* Investigate Unity WebGL exports for Mouse Game.
* Investigate GameMaker HTML5 exports for Monkey Atoll and Pesky Neighbors.
* Explore integrating playable game experiences directly into GameScope. 
* Obtain permission from project collaborators before publicly distributing playable builds and associated assets.

### Additional Platform Improvements

* Expand the collection of supported games.
* Improve analytics and sentiment visualization.
* Explore additional machine-learning approaches.
* Improve the overall user experience and accessibility.

## Project Goals 
GameScope aims to demonstrate the integration of full-stack web development, REST APIs, database management, and machine learning into one application.

It also provides an opportunity to explore how natural language processing can help developers and gaming communities better understand player feedback.

## Author
### Taniyah Armstrong
Computer Science | AI, Robotics, & Gaming

[LinkedIn](https://www.linkedin.com/in/taniyah-armstrong/)  
[GitHub](https://github.com/Taniyah-A)