package com.wooteco.wooteco_game_app.service

import com.wooteco.wooteco_game_app.domain.ImageSimilarityClient
import com.wooteco.wooteco_game_app.dto.SimilarityResult
import org.springframework.stereotype.Service

@Service
class ImageSimilarityService(private val client: ImageSimilarityClient) {

    fun calculateSimilarity(userImagePath: String): SimilarityResult {
        val similarity = client.getSimilarity(userImagePath)

        return similarity
    }
}
