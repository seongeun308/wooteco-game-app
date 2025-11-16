package com.wooteco.wooteco_game_app.controller

import com.wooteco.wooteco_game_app.dto.SimilarityResponse
import com.wooteco.wooteco_game_app.service.ImageSimilarityService
import org.springframework.core.io.ResourceLoader
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.multipart.MultipartFile
import java.util.*

@RestController
class ImageSimilarityController(
    private val service: ImageSimilarityService,
    private val resourceLoader: ResourceLoader
) {

    @PostMapping("/similarity")
    fun calculate(@RequestParam("image") userImage: MultipartFile): ResponseEntity<SimilarityResponse> {
        val (cosineSimilarity, similarityPercent) = service.calculateSimilarity(userImage)
        val similarityResponse = SimilarityResponse(percent = similarityPercent)

        return ResponseEntity.ok(similarityResponse);
    }
}