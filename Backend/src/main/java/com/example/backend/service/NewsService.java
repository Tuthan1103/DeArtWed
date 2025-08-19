package com.example.backend.service;

import com.example.backend.dto.NewsDTO;
import com.example.backend.model.News;
import org.springframework.http.ResponseEntity;

import java.util.List;

public interface NewsService {
    List<NewsDTO> getAllNews();
    NewsDTO getNewsById(Long id);
    NewsDTO createNews(NewsDTO newsDTO);
    void deleteNews(Long id);
    News saveNews(String title, String description, String savedFileName, String thumbnailFileName);
}
