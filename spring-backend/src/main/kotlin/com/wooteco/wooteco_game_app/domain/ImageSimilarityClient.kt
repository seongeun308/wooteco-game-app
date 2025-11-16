package com.wooteco.wooteco_game_app.domain

import com.wooteco.wooteco_game_app.dto.SimilarityResult
import org.springframework.core.io.InputStreamResource
import org.springframework.core.io.Resource
import org.springframework.core.io.ResourceLoader
import org.springframework.http.MediaType
import org.springframework.http.client.MultipartBodyBuilder
import org.springframework.stereotype.Component
import org.springframework.web.multipart.MultipartFile
import org.springframework.web.reactive.function.BodyInserters
import org.springframework.web.reactive.function.client.WebClient

@Component
class ImageSimilarityClient(
    private val webClient: WebClient,
    private val resourceLoader: ResourceLoader
) {

    fun getSimilarity(image: MultipartFile): SimilarityResult {
        val builder = MultipartBodyBuilder()

        builder.part("user_image", InputStreamResource(image.inputStream))
            .filename(image.originalFilename.toString())

        val baseImage: Resource = resourceLoader.getResource("classpath:static/images/base_image.png")

        builder.part("base_image", baseImage)
            .filename(image.originalFilename.toString())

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