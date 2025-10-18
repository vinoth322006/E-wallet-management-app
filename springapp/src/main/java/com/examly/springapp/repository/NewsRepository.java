package com.examly.springapp.repository;

import com.examly.springapp.model.News;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface NewsRepository extends JpaRepository<News, Long> {
    Page<News> findAllByOrderByPublishedAtDesc(Pageable pageable);
    Optional<News> findByUrl(String url);
    boolean existsByUrl(String url);
}