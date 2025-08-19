package com.example.backend.service.impl;

import com.example.backend.model.News;
import com.example.backend.repository.NewsRepository;
import com.example.backend.service.NewsService;
import com.example.backend.dto.NewsDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.beans.BeanUtils;
import java.sql.Timestamp;

import java.util.List;
import com.example.backend.exception.ResourceNotFoundException;
import java.time.LocalDateTime;
@Service
public class NewsServiceImpl implements NewsService {
    @Autowired
    private NewsRepository repository;

    private NewsDTO toDTO(News news) {
        NewsDTO dto = new NewsDTO();
        dto.setId(news.getId());
        dto.setTitle(news.getTitle());
        dto.setDescription(news.getDescription());
        dto.setFilePath(news.getFilePath());
        dto.setThumbnailPath(news.getThumbnailPath());
        dto.setCreatedAt(news.getCreatedAt());

        return dto;
    }

    @Override
    public List<NewsDTO> getAllNews() {
        return repository.findAll().stream().map(this::toDTO).toList();
    }

    @Override
    public NewsDTO getNewsById(Long id) {
        News news = repository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy bài viết với id: " + id));
        return toDTO(news);
    }


    @Override
    public NewsDTO createNews(NewsDTO dto) {
        News news = new News();
        BeanUtils.copyProperties(dto, news);
        news.setCreatedAt(LocalDateTime.now());
        return toDTO(repository.save(news));
    }

    @Override
    public void deleteNews(Long id) {
        if (!repository.existsById(id)) {
            throw new ResourceNotFoundException("News not found with ID: " + id);
        }
        repository.deleteById(id);
    }

    @Override
    public News saveNews(String title, String description, String filePath, String thumbnailPath) {
        News news = new News();
        news.setTitle(title);
        news.setDescription(description);
        news.setFilePath(filePath);
        news.setThumbnailPath(thumbnailPath);
        news.setCreatedAt(LocalDateTime.now());
        return repository.save(news);
    }


}
