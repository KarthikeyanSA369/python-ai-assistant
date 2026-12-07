
from flask import Flask, render_template, request, jsonify
import joblib
import numpy as np
from sklearn.preprocessing import MinMaxScaler

app = Flask(__name__)

# Load trained model files
movie_features = joblib.load("movie_features.pkl")
movie_similarity = joblib.load("movie_similarity.pkl")
tfidf_matrix = joblib.load("tfidf_matrix.pkl")
tfidf = joblib.load("tfidf_vectorizer.pkl")

# Handle missing rating values
movie_features = movie_features.reset_index(drop=True)

for column in ["average_rating", "weighted_rating"]:
    if column in movie_features.columns:
        movie_features[column] = movie_features[column].fillna(
            movie_features[column].mean()
        )

movie_features["rating_count"] = (
    movie_features["rating_count"].fillna(0)
)

# Normalize weighted ratings once
rating_values = movie_features["weighted_rating"].to_numpy()
rating_values = np.nan_to_num(rating_values)

scaler = MinMaxScaler()
movie_features["rating_score"] = scaler.fit_transform(
    rating_values.reshape(-1, 1)
).flatten()


def recommend_movies(movie_title, top_n=10):

    matches = movie_features[
        movie_features["title"].str.contains(
            movie_title, case=False, regex=False, na=False
        )
    ]

    if matches.empty:
        return []

    # Use the first matching movie
    movie_index = matches.index[0]

    # Get similarity scores from saved matrix
    similarity_scores = movie_similarity[
        movie_index
    ].toarray().flatten()

    candidates = movie_features.copy()
    candidates["similarity"] = similarity_scores

    # Remove the selected movie
    candidates = candidates.drop(index=movie_index)

    # Hybrid recommendation score
    candidates["hybrid_score"] = (
        0.70 * candidates["similarity"]
        + 0.30 * candidates["rating_score"]
    )

    results = candidates.sort_values(
        "hybrid_score", ascending=False
    ).head(top_n)

    return [
        {
            "title": row["title"],
            "genres": row["genres"],
            "rating": round(float(row["average_rating"]), 2),
            "rating_count": int(row["rating_count"]),
            "similarity": round(float(row["similarity"]), 4),
            "score": round(float(row["hybrid_score"]), 4)
        }
        for _, row in results.iterrows()
    ]


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/recommend", methods=["POST"])
def recommend():

    data = request.get_json(silent=True) or {}
    movie_title = data.get("movie", "").strip()

    if not movie_title:
        return jsonify({
            "success": False,
            "message": "Please enter a movie name."
        }), 400

    results = recommend_movies(movie_title)

    if not results:
        return jsonify({
            "success": False,
            "message": "Movie not found. Try another title."
        }), 404

    return jsonify({
        "success": True,
        "searched_movie": movie_title,
        "recommendations": results
    })


if __name__ == "__main__":
    app.run(debug=True, host="127.0.0.1", port=5000)
