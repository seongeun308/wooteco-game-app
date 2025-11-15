package com.wooteco.wooteco_game_app.controller

import com.wooteco.wooteco_game_app.service.ImageSimilarityService
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import org.springframework.web.multipart.MultipartFile

@RestController
class ImageSimilarityController(private val service: ImageSimilarityService) {

    @PostMapping("/similarity")
    fun calculate(@RequestParam("image") userImage: MultipartFile): ResponseEntity<Float> {
        val (cosineSimilarity, similarityPercent) = service.calculateSimilarity(userImage)

        return ResponseEntity.ok(similarityPercent);
    }
}