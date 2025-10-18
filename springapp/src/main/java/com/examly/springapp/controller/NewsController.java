package com.examly.springapp.controller;

import com.examly.springapp.model.News;
import com.examly.springapp.repository.NewsRepository;
import com.examly.springapp.service.NewsScraperService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/news")
@CrossOrigin(origins = "*")
public class NewsController {
    
    @Autowired
    private NewsRepository newsRepository;
    
    @Autowired
    private NewsScraperService newsScraperService;
    
    @GetMapping
    public ResponseEntity<Page<News>> getNews(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        
        Pageable pageable = PageRequest.of(page, size);
        Page<News> news = newsRepository.findAllByOrderByPublishedAtDesc(pageable);
        return ResponseEntity.ok(news);
    }
    
    @PostMapping("/refresh")
    public ResponseEntity<String> refreshNews() {
        newsScraperService.refreshNews();
        return ResponseEntity.ok("News refresh initiated");
    }
}