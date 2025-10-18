package com.examly.springapp.dto;

import java.math.BigDecimal;
import java.util.Map;

public class ExpenseStatsDto {
    private BigDecimal totalExpenses;
    private Map<String, BigDecimal> categoryBreakdown;
    private Map<String, BigDecimal> monthlyExpenses;

    public BigDecimal getTotalExpenses() {
        return totalExpenses;
    }

    public void setTotalExpenses(BigDecimal totalExpenses) {
        this.totalExpenses = totalExpenses;
    }

    public Map<String, BigDecimal> getCategoryBreakdown() {
        return categoryBreakdown;
    }

    public void setCategoryBreakdown(Map<String, BigDecimal> categoryBreakdown) {
        this.categoryBreakdown = categoryBreakdown;
    }

    public Map<String, BigDecimal> getMonthlyExpenses() {
        return monthlyExpenses;
    }

    public void setMonthlyExpenses(Map<String, BigDecimal> monthlyExpenses) {
        this.monthlyExpenses = monthlyExpenses;
    }
}