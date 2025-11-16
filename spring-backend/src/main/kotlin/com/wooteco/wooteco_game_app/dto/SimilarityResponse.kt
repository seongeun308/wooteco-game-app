package com.wooteco.wooteco_game_app.dto

data class SimilarityResponse (
    val percent: Float,
    val baseImage: String = "/images/base_image.png"
)