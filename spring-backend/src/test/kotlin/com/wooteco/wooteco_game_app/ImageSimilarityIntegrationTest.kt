package com.wooteco.wooteco_game_app

import com.wooteco.wooteco_game_app.service.ImageSimilarityService
import org.springframework.beans.factory.annotation.Autowired
import org.springframework.boot.test.context.SpringBootTest
import org.springframework.core.io.ResourceLoader
import kotlin.test.Test
import kotlin.test.assertNotNull

@SpringBootTest
class ImageSimilarityIntegrationTest {

    @Autowired
    private lateinit var service: ImageSimilarityService

    @Autowired
    private lateinit var resourceLoader: ResourceLoader

    @Test
    fun test() {
        val resource = resourceLoader.getResource("classpath:test_image.png")
        println("File exists: ${resource.file.exists()}")

        val imageFile = resource.file

        val result = service.calculateSimilarity(imageFile.absolutePath)

        assertNotNull(result)
        // todo: 검증 목록 추가
    }
}