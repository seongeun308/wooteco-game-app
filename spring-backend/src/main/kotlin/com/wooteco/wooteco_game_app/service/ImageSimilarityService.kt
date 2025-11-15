package com.wooteco.wooteco_game_app.service

import com.wooteco.wooteco_game_app.domain.ImageSimilarityClient
import com.wooteco.wooteco_game_app.dto.SimilarityResult
import org.springframework.stereotype.Service
import org.springframework.web.multipart.MultipartFile

@Service
class ImageSimilarityService(private val client: ImageSimilarityClient) {

    fun calculateSimilarity(userImage: MultipartFile): SimilarityResult {
        val similarity = client.getSimilarity(userImage)

        return similarity
    }
}
