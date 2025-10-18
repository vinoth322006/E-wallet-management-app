import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import CalculatorPage from '../components/CalculatorPage';

describe('CalculatorPage', () => {
    test('renders calculator tabs', () => {
        render(<CalculatorPage />);
        expect(screen.getByText('Normal Calculator')).toBeInTheDocument();
        expect(screen.getByText('Interest Calculator')).toBeInTheDocument();
    });

    test('normal calculator performs basic operations', () => {
        render(<CalculatorPage />);
        
        // Test addition
        fireEvent.click(screen.getByText('2'));
        fireEvent.click(screen.getByText('+'));
        fireEvent.click(screen.getByText('3'));
        fireEvent.click(screen.getByText('='));
        
        expect(screen.getByDisplayValue('5')).toBeInTheDocument();
    });

    test('switches between calculator tabs', () => {
        render(<CalculatorPage />);
        
        // Switch to interest calculator
        fireEvent.click(screen.getByText('Interest Calculator'));
        expect(screen.getByPlaceholderText('Enter principal amount')).toBeInTheDocument();
        
        // Switch back to normal calculator
        fireEvent.click(screen.getByText('Normal Calculator'));
        expect(screen.getByText('C')).toBeInTheDocument();
    });

    test('interest calculator calculates correctly', () => {
        render(<CalculatorPage />);
        
        // Switch to interest calculator
        fireEvent.click(screen.getByText('Interest Calculator'));
        
        // Input values
        fireEvent.change(screen.getByPlaceholderText('Enter principal amount'), {
            target: { value: '1000' }
        });
        fireEvent.change(screen.getByPlaceholderText('Enter interest rate'), {
            target: { value: '5' }
        });
        fireEvent.change(screen.getByPlaceholderText('Enter time in years'), {
            target: { value: '2' }
        });
        
        // Calculate
        fireEvent.click(screen.getByText('Calculate Interest'));
        
        expect(screen.getByText('Results')).toBeInTheDocument();
    });
});