package com.wooteco.wooteco_game_app.domain

import com.wooteco.wooteco_game_app.dto.SimilarityResult
import org.springframework.core.io.FileSystemResource
import org.springframework.http.MediaType
import org.springframework.http.client.MultipartBodyBuilder
import org.springframework.stereotype.Component
import org.springframework.web.reactive.function.BodyInserters
import org.springframework.web.reactive.function.client.WebClient

@Component
class ImageSimilarityClient(private val webClient: WebClient) {

    fun getSimilarity(imagePath: String): SimilarityResult {
        val resource = FileSystemResource(imagePath)

        val builder = MultipartBodyBuilder()
        builder.part("image", resource)

        val response = webClient.post()
            .uri("/similarity")
            .contentType(MediaType.MULTIPART_FORM_DATA)
            .body(BodyInserters.fromMultipartData(builder.build()))
            .retrieve()
            .bodyToMono(SimilarityResult::class.java)
            .block() ?: throw RuntimeException("No Response from Python Server")

        return response
    }
}