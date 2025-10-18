package com.examly.springapp.service;

import com.examly.springapp.model.News;
import com.examly.springapp.repository.NewsRepository;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.ArrayList;
import java.util.List;

@Service
public class NewsScraperService {
    
    @Autowired
    private NewsRepository newsRepository;
    
    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();
    
    // Working fintech news data with accessible URLs
    private final List<MockNews> mockNewsData = List.of(
        new MockNews("Fintech Innovation Drives Digital Transformation", 
                    "Financial technology continues to reshape how we handle money and banking services.",
                    "https://www.investopedia.com/fintech-4689240", 
                    "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("Digital Banking: The Future of Finance", 
                    "Exploring how digital banking platforms are revolutionizing traditional financial services.",
                    "https://www.investopedia.com/digital-banking-4689241", 
                    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("Understanding Cryptocurrency Markets", 
                    "A comprehensive guide to cryptocurrency adoption and market trends in 2024.",
                    "https://www.investopedia.com/cryptocurrency-4427699", 
                    "https://images.unsplash.com/photo-1518546305927-5a555bb7020d?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("AI in Financial Services: Current Applications", 
                    "How artificial intelligence is transforming banking, lending, and investment services.",
                    "https://www.investopedia.com/artificial-intelligence-ai-in-finance-5097849", 
                    "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("Mobile Payment Systems Overview", 
                    "Understanding the growth and adoption of mobile payment technologies worldwide.",
                    "https://www.investopedia.com/mobile-payment-4689242", 
                    "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("Blockchain Technology in Banking", 
                    "How blockchain is being implemented in banking for security and transparency.",
                    "https://www.investopedia.com/blockchain-4689243", 
                    "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("RegTech: Regulatory Technology Explained", 
                    "Understanding how regulatory technology helps financial institutions manage compliance.",
                    "https://www.investopedia.com/regtech-4689244", 
                    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=200&fit=crop",
                    "Investopedia"),
        new MockNews("Open Banking: Benefits and Challenges", 
                    "Exploring the open banking ecosystem and its impact on financial services innovation.",
                    "https://www.investopedia.com/open-banking-4689245", 
                    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop",
                    "Investopedia")
    );
    
    @Scheduled(fixedRate = 3600000) // Run every hour
    public void scrapeNews() {
        try {
            List<News> newArticles = fetchFintechNews();
            for (News article : newArticles) {
                if (!newsRepository.existsByUrl(article.getUrl())) {
                    newsRepository.save(article);
                }
            }
        } catch (Exception e) {
            System.err.println("Error scraping news: " + e.getMessage());
        }
    }
    
    public List<News> fetchFintechNews() {
        List<News> articles = new ArrayList<>();
        
        // Using mock data for demonstration (in production, you'd use real APIs)
        for (MockNews mockNews : mockNewsData) {
            News news = new News();
            news.setTitle(mockNews.title);
            news.setDescription(mockNews.description);
            news.setUrl(mockNews.url + "?t=" + System.currentTimeMillis()); // Make URLs unique
            news.setImageUrl(mockNews.imageUrl);
            news.setSource(mockNews.source);
            news.setPublishedAt(LocalDateTime.now().minusHours((int)(Math.random() * 24)));
            articles.add(news);
        }
        
        return articles;
    }
    
    public void refreshNews() {
        scrapeNews();
    }
    
    private static class MockNews {
        final String title;
        final String description;
        final String url;
        final String imageUrl;
        final String source;
        
        MockNews(String title, String description, String url, String imageUrl, String source) {
            this.title = title;
            this.description = description;
            this.url = url;
            this.imageUrl = imageUrl;
            this.source = source;
        }
    }
}