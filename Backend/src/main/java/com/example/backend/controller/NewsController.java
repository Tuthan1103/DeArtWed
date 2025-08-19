package com.example.backend.controller;

import com.example.backend.dto.NewsDTO;
import com.example.backend.exception.ResourceNotFoundException;
import com.example.backend.model.News;
import com.example.backend.service.FileStorageService;
import com.example.backend.service.NewsService;
import com.example.backend.repository.NewsRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.core.io.Resource;
import org.springframework.core.io.FileSystemResource;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.time.LocalDateTime;
import java.util.List;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.multipart.MultipartFile;
import java.sql.Timestamp;
import java.io.File;
import java.io.IOException;
import java.util.stream.Collectors;


@RestController
@RequestMapping("/api/news")
@CrossOrigin(origins = "http://localhost:3000")
public class NewsController {
    @Autowired
    private NewsRepository repository;
    @Autowired
    private NewsService service;
    @Autowired
    private FileStorageService fileStorageService;


//    private NewsDTO convertToDTO(News news) {
//        NewsDTO dto = new NewsDTO();
//        dto.setId(news.getId());
//        dto.setTitle(news.getTitle());
//        dto.setDescription(news.getDescription());
//        dto.setFilePath(news.getFilePath());
//        dto.setThumbnailPath(news.getThumbnailPath());
//        dto.setImageUrl(news.getImageUrl());
//        dto.setCreatedAt(news.getCreatedAt());
//        return dto;
//    }
//    @GetMapping
//    public List<NewsDTO> getAll() {
//        return service.getAllNews();
//    }

//    @GetMapping("/{id}")
//    public NewsDTO getById(@PathVariable Long id) {
//        return service.getNewsById(id);
//    }

    @GetMapping("/{id}")
    public ResponseEntity<NewsDTO> getById(@PathVariable Long id) {
        if (id == null) {
            return ResponseEntity.badRequest().build();
        }

        NewsDTO dto = service.getNewsById(id);
        return ResponseEntity.ok(dto);
    }



    @PostMapping
    public NewsDTO create(@RequestBody NewsDTO dto) {
        return service.createNews(dto);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteNews(id);
    }

    @PostMapping("/upload")
    public ResponseEntity<?> uploadNews(
            @RequestParam("title") String title,
            @RequestParam("description") String description,
            @RequestParam("file") MultipartFile file,
            @RequestParam("thumbnail") MultipartFile thumbnail
    ) {
        try {
            String savedFileName = fileStorageService.saveFile(file);
            String thumbnailFileName = fileStorageService.saveFile(thumbnail);

            News savedNews = service.saveNews(
                    title,
                    description,
                    savedFileName,        // không phải "uploads/..."
                    thumbnailFileName     // không phải "uploads/..."
            );
            NewsDTO dto = new NewsDTO();
            dto.setId(savedNews.getId()); // 🔴 Phải có dòng này!
            dto.setTitle(savedNews.getTitle());
            dto.setDescription(savedNews.getDescription());
            dto.setFilePath(savedNews.getFilePath());
            dto.setThumbnailPath(savedNews.getThumbnailPath());
            dto.setCreatedAt(savedNews.getCreatedAt());

            return new ResponseEntity<>(dto, HttpStatus.CREATED);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Upload lỗi!");
        }
    }


    @GetMapping("/uploads/{filename:.+}")
    public ResponseEntity<Resource> serveFile(@PathVariable String filename) {
        try {
            Path file = Paths.get("uploads").resolve(filename);
            Resource resource = new FileSystemResource(file.toFile());

            if (!resource.exists()) {
                return ResponseEntity.notFound().build();
            }

            String contentType = Files.probeContentType(file);
            if (contentType == null || contentType.isBlank()) {
                contentType = "application/pdf";
            }

            return ResponseEntity.ok()
                    .header(HttpHeaders.CONTENT_TYPE, contentType)
                    .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + filename + "\"")
                    .body(resource);

        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }





    @GetMapping
    public List<NewsDTO> getAllNews() {
        List<News> newsList = repository.findAll();
        return newsList.stream().map(news -> {
            NewsDTO dto = new NewsDTO();
            dto.setId(news.getId());
            dto.setTitle(news.getTitle());
            dto.setDescription(news.getDescription());
            dto.setFilePath(news.getFilePath());
            dto.setThumbnailPath(news.getThumbnailPath());
            return dto;
        }).collect(Collectors.toList());
    }


}


