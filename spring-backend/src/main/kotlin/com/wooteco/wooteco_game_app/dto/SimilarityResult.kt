package com.wooteco.wooteco_game_app.dto

import com.fasterxml.jackson.annotation.JsonProperty

data class SimilarityResult (
    @JsonProperty("cosine_similarity")
    val cosineSimilarity: Float,
    @JsonProperty("similarity_percent")
    val similarityPercent: Float
)