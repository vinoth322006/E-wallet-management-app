import React, { useState } from 'react';

const CalculatorPage = () => {
    const [activeTab, setActiveTab] = useState('normal');
    const [display, setDisplay] = useState('0');
    const [previousValue, setPreviousValue] = useState(null);
    const [operation, setOperation] = useState(null);
    const [waitingForOperand, setWaitingForOperand] = useState(false);
    const [memory, setMemory] = useState(0);
    const [history, setHistory] = useState([]);

    // Interest Calculator State
    const [principal, setPrincipal] = useState('');
    const [rate, setRate] = useState('');
    const [time, setTime] = useState('');
    const [compound, setCompound] = useState('1');
    const [interestResult, setInterestResult] = useState(null);

    // Loan Calculator State
    const [loanAmount, setLoanAmount] = useState('');
    const [loanRate, setLoanRate] = useState('');
    const [loanTerm, setLoanTerm] = useState('');
    const [loanResult, setLoanResult] = useState(null);

    // Investment Calculator State
    const [initialInvestment, setInitialInvestment] = useState('');
    const [monthlyContribution, setMonthlyContribution] = useState('');
    const [investmentRate, setInvestmentRate] = useState('');
    const [investmentYears, setInvestmentYears] = useState('');
    const [investmentResult, setInvestmentResult] = useState(null);

    // Currency Converter State
    const [fromAmount, setFromAmount] = useState('');
    const [fromCurrency, setFromCurrency] = useState('USD');
    const [toCurrency, setToCurrency] = useState('EUR');
    const [convertedAmount, setConvertedAmount] = useState(null);

    // Tip Calculator State
    const [billAmount, setBillAmount] = useState('');
    const [tipPercent, setTipPercent] = useState('15');
    const [splitPeople, setSplitPeople] = useState('1');
    const [tipResult, setTipResult] = useState(null);

    // Normal Calculator Functions
    const inputNumber = (num) => {
        if (waitingForOperand) {
            setDisplay(String(num));
            setWaitingForOperand(false);
        } else {
            setDisplay(display === '0' ? String(num) : display + num);
        }
    };

    const inputOperation = (nextOperation) => {
        const inputValue = parseFloat(display);

        if (previousValue === null) {
            setPreviousValue(inputValue);
        } else if (operation) {
            const currentValue = previousValue || 0;
            const newValue = calculate(currentValue, inputValue, operation);

            setDisplay(String(newValue));
            setPreviousValue(newValue);
        }

        setWaitingForOperand(true);
        setOperation(nextOperation);
    };

    const calculate = (firstValue, secondValue, operation) => {
        switch (operation) {
            case '+': return firstValue + secondValue;
            case '-': return firstValue - secondValue;
            case '*': return firstValue * secondValue;
            case '/': return firstValue / secondValue;
            case '=': return secondValue;
            default: return secondValue;
        }
    };

    const performCalculation = () => {
        const inputValue = parseFloat(display);

        if (previousValue !== null && operation) {
            const newValue = calculate(previousValue, inputValue, operation);
            setDisplay(String(newValue));
            addToHistory(`${previousValue} ${operation} ${inputValue} = ${newValue}`);
            setPreviousValue(null);
            setOperation(null);
            setWaitingForOperand(true);
        }
    };

    const clearCalculator = () => {
        setDisplay('0');
        setPreviousValue(null);
        setOperation(null);
        setWaitingForOperand(false);
    };

    const addToHistory = (calculation) => {
        setHistory(prev => [calculation, ...prev.slice(0, 9)]);
    };

    const memoryStore = () => {
        setMemory(parseFloat(display));
    };

    const memoryRecall = () => {
        setDisplay(String(memory));
        setWaitingForOperand(true);
    };

    const memoryClear = () => {
        setMemory(0);
    };

    const memoryAdd = () => {
        setMemory(prev => prev + parseFloat(display));
    };

    const scientificFunction = (func) => {
        const value = parseFloat(display);
        let result;
        switch(func) {
            case 'sin': result = Math.sin(value * Math.PI / 180); break;
            case 'cos': result = Math.cos(value * Math.PI / 180); break;
            case 'tan': result = Math.tan(value * Math.PI / 180); break;
            case 'log': result = Math.log10(value); break;
            case 'ln': result = Math.log(value); break;
            case 'sqrt': result = Math.sqrt(value); break;
            case 'square': result = value * value; break;
            case 'inverse': result = 1 / value; break;
            default: result = value;
        }
        setDisplay(String(result));
        addToHistory(`${func}(${value}) = ${result}`);
        setWaitingForOperand(true);
    };

    // Interest Calculator Functions
    const calculateInterest = () => {
        const p = parseFloat(principal);
        const r = parseFloat(rate) / 100;
        const t = parseFloat(time);
        const n = parseFloat(compound);

        if (!p || !r || !t) return;

        const simpleInterest = p * r * t;
        const compoundAmount = p * Math.pow((1 + r / n), n * t);
        const compoundInterest = compoundAmount - p;

        setInterestResult({
            principal: p,
            simpleInterest: simpleInterest.toFixed(2),
            compoundAmount: compoundAmount.toFixed(2),
            compoundInterest: compoundInterest.toFixed(2)
        });
    };

    const calculateLoan = () => {
        const p = parseFloat(loanAmount);
        const r = parseFloat(loanRate) / 100 / 12;
        const n = parseFloat(loanTerm) * 12;

        if (!p || !r || !n) return;

        const monthlyPayment = (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
        const totalPayment = monthlyPayment * n;
        const totalInterest = totalPayment - p;

        setLoanResult({
            monthlyPayment: monthlyPayment.toFixed(2),
            totalPayment: totalPayment.toFixed(2),
            totalInterest: totalInterest.toFixed(2)
        });
    };

    const calculateInvestment = () => {
        const initial = parseFloat(initialInvestment) || 0;
        const monthly = parseFloat(monthlyContribution) || 0;
        const rate = parseFloat(investmentRate) / 100 / 12;
        const months = parseFloat(investmentYears) * 12;

        if (!rate || !months) return;

        const futureValue = initial * Math.pow(1 + rate, months) + 
                           monthly * ((Math.pow(1 + rate, months) - 1) / rate);
        const totalContributions = initial + (monthly * months);
        const totalGains = futureValue - totalContributions;

        setInvestmentResult({
            futureValue: futureValue.toFixed(2),
            totalContributions: totalContributions.toFixed(2),
            totalGains: totalGains.toFixed(2)
        });
    };

    const convertCurrency = () => {
        const rates = {
            USD: { EUR: 0.85, GBP: 0.73, JPY: 110, CAD: 1.25, AUD: 1.35 },
            EUR: { USD: 1.18, GBP: 0.86, JPY: 129, CAD: 1.47, AUD: 1.59 },
            GBP: { USD: 1.37, EUR: 1.16, JPY: 150, CAD: 1.71, AUD: 1.85 }
        };
        
        const amount = parseFloat(fromAmount);
        if (!amount) return;
        
        let result = amount;
        if (fromCurrency !== toCurrency) {
            result = amount * (rates[fromCurrency]?.[toCurrency] || 1);
        }
        
        setConvertedAmount(result.toFixed(2));
    };

    const calculateTip = () => {
        const bill = parseFloat(billAmount);
        const tip = parseFloat(tipPercent);
        const people = parseFloat(splitPeople);

        if (!bill || !tip || !people) return;

        const tipAmount = (bill * tip) / 100;
        const total = bill + tipAmount;
        const perPerson = total / people;
        const tipPerPerson = tipAmount / people;

        setTipResult({
            tipAmount: tipAmount.toFixed(2),
            total: total.toFixed(2),
            perPerson: perPerson.toFixed(2),
            tipPerPerson: tipPerPerson.toFixed(2)
        });
    };

    return (
        <div style={{ padding: '24px', maxWidth: '1200px', margin: '0 auto' }}>
            <h1 style={{ marginBottom: '24px', color: '#1f2937' }}>Calculator Suite</h1>
            
            {/* Tab Navigation */}
            <div style={{ 
                display: 'flex', 
                marginBottom: '24px',
                borderBottom: '2px solid #e5e7eb',
                flexWrap: 'wrap',
                gap: '4px'
            }}>
                {[
                    { key: 'normal', label: 'Calculator' },
                    { key: 'scientific', label: 'Scientific' },
                    { key: 'interest', label: 'Interest' },
                    { key: 'loan', label: 'Loan' },
                    { key: 'investment', label: 'Investment' },
                    { key: 'currency', label: 'Currency' },
                    { key: 'tip', label: 'Tip' }
                ].map(tab => (
                    <button
                        key={tab.key}
                        onClick={() => setActiveTab(tab.key)}
                        style={{
                            padding: '8px 16px',
                            border: 'none',
                            background: activeTab === tab.key ? '#3b82f6' : 'transparent',
                            color: activeTab === tab.key ? 'white' : '#6b7280',
                            cursor: 'pointer',
                            borderRadius: '6px',
                            fontWeight: '500',
                            fontSize: '14px'
                        }}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Normal Calculator */}
            {activeTab === 'normal' && (
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    <div style={cardStyle}>
                        <div style={displayStyle}>{display}</div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', marginBottom: '16px' }}>
                            <button onClick={memoryClear} style={{...buttonStyle, background: '#ef4444'}}>MC</button>
                            <button onClick={memoryRecall} style={{...buttonStyle, background: '#f59e0b'}}>MR</button>
                            <button onClick={memoryStore} style={{...buttonStyle, background: '#f59e0b'}}>MS</button>
                            <button onClick={memoryAdd} style={{...buttonStyle, background: '#f59e0b'}}>M+</button>
                        </div>
                        
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
                            <button onClick={clearCalculator} style={buttonStyle}>C</button>
                            <button onClick={() => inputOperation('/')} style={buttonStyle}>÷</button>
                            <button onClick={() => inputOperation('*')} style={buttonStyle}>×</button>
                            <button onClick={() => inputOperation('-')} style={buttonStyle}>-</button>
                            
                            <button onClick={() => inputNumber(7)} style={buttonStyle}>7</button>
                            <button onClick={() => inputNumber(8)} style={buttonStyle}>8</button>
                            <button onClick={() => inputNumber(9)} style={buttonStyle}>9</button>
                            <button onClick={() => inputOperation('+')} style={buttonStyle}>+</button>
                            
                            <button onClick={() => inputNumber(4)} style={buttonStyle}>4</button>
                            <button onClick={() => inputNumber(5)} style={buttonStyle}>5</button>
                            <button onClick={() => inputNumber(6)} style={buttonStyle}>6</button>
                            <button onClick={performCalculation} style={{...buttonStyle, gridRow: 'span 2', background: '#10b981'}}>
                                =
                            </button>
                            
                            <button onClick={() => inputNumber(1)} style={buttonStyle}>1</button>
                            <button onClick={() => inputNumber(2)} style={buttonStyle}>2</button>
                            <button onClick={() => inputNumber(3)} style={buttonStyle}>3</button>
                            
                            <button onClick={() => inputNumber(0)} style={{...buttonStyle, gridColumn: 'span 2'}}>0</button>
                            <button onClick={() => inputNumber('.')} style={buttonStyle}>.</button>
                        </div>
                    </div>
                    
                    {history.length > 0 && (
                        <div style={cardStyle}>
                            <h4 style={{ marginBottom: '16px', color: '#1f2937' }}>History</h4>
                            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
                                {history.map((calc, index) => (
                                    <div key={index} style={{
                                        padding: '8px',
                                        borderBottom: '1px solid #e5e7eb',
                                        fontSize: '14px',
                                        color: '#6b7280'
                                    }}>
                                        {calc}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Scientific Calculator */}
            {activeTab === 'scientific' && (
                <div style={cardStyle}>
                    <div style={displayStyle}>{display}</div>
                    
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '6px' }}>
                        <button onClick={() => scientificFunction('sin')} style={{...buttonStyle, background: '#8b5cf6'}}>sin</button>
                        <button onClick={() => scientificFunction('cos')} style={{...buttonStyle, background: '#8b5cf6'}}>cos</button>
                        <button onClick={() => scientificFunction('tan')} style={{...buttonStyle, background: '#8b5cf6'}}>tan</button>
                        <button onClick={() => scientificFunction('log')} style={{...buttonStyle, background: '#8b5cf6'}}>log</button>
                        <button onClick={() => scientificFunction('ln')} style={{...buttonStyle, background: '#8b5cf6'}}>ln</button>
                        
                        <button onClick={() => scientificFunction('sqrt')} style={{...buttonStyle, background: '#06b6d4'}}>√</button>
                        <button onClick={() => scientificFunction('square')} style={{...buttonStyle, background: '#06b6d4'}}>x²</button>
                        <button onClick={() => scientificFunction('inverse')} style={{...buttonStyle, background: '#06b6d4'}}>1/x</button>
                        <button onClick={clearCalculator} style={buttonStyle}>C</button>
                        <button onClick={() => inputOperation('/')} style={buttonStyle}>÷</button>
                        
                        <button onClick={() => inputNumber(7)} style={buttonStyle}>7</button>
                        <button onClick={() => inputNumber(8)} style={buttonStyle}>8</button>
                        <button onClick={() => inputNumber(9)} style={buttonStyle}>9</button>
                        <button onClick={() => inputOperation('*')} style={buttonStyle}>×</button>
                        <button onClick={() => inputOperation('-')} style={buttonStyle}>-</button>
                        
                        <button onClick={() => inputNumber(4)} style={buttonStyle}>4</button>
                        <button onClick={() => inputNumber(5)} style={buttonStyle}>5</button>
                        <button onClick={() => inputNumber(6)} style={buttonStyle}>6</button>
                        <button onClick={() => inputOperation('+')} style={buttonStyle}>+</button>
                        <button onClick={performCalculation} style={{...buttonStyle, gridRow: 'span 2', background: '#10b981'}}>=</button>
                        
                        <button onClick={() => inputNumber(1)} style={buttonStyle}>1</button>
                        <button onClick={() => inputNumber(2)} style={buttonStyle}>2</button>
                        <button onClick={() => inputNumber(3)} style={buttonStyle}>3</button>
                        <button onClick={() => inputNumber('.')} style={buttonStyle}>.</button>
                        
                        <button onClick={() => inputNumber(0)} style={{...buttonStyle, gridColumn: 'span 4'}}>0</button>
                    </div>
                </div>
            )}

            {/* Interest Calculator */}
            {activeTab === 'interest' && (
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Interest Calculator</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
                        <div>
                            <label style={labelStyle}>Principal Amount ($)</label>
                            <input type="number" value={principal} onChange={(e) => setPrincipal(e.target.value)} style={inputStyle} placeholder="Enter principal amount" />
                        </div>
                        <div>
                            <label style={labelStyle}>Interest Rate (%)</label>
                            <input type="number" value={rate} onChange={(e) => setRate(e.target.value)} style={inputStyle} placeholder="Enter interest rate" />
                        </div>
                        <div>
                            <label style={labelStyle}>Time Period (years)</label>
                            <input type="number" value={time} onChange={(e) => setTime(e.target.value)} style={inputStyle} placeholder="Enter time in years" />
                        </div>
                        <div>
                            <label style={labelStyle}>Compound Frequency</label>
                            <select value={compound} onChange={(e) => setCompound(e.target.value)} style={inputStyle}>
                                <option value="1">Annually</option>
                                <option value="2">Semi-annually</option>
                                <option value="4">Quarterly</option>
                                <option value="12">Monthly</option>
                                <option value="365">Daily</option>
                            </select>
                        </div>
                    </div>
                    <button onClick={calculateInterest} style={buttonPrimaryStyle}>Calculate Interest</button>
                    {interestResult && (
                        <div style={resultStyle}>
                            <h4>Interest Results</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                                <div><strong>Principal Amount:</strong> ${interestResult.principal.toFixed(2)}</div>
                                <div><strong>Simple Interest:</strong> ${interestResult.simpleInterest}</div>
                                <div><strong>Compound Amount:</strong> ${interestResult.compoundAmount}</div>
                                <div><strong>Compound Interest:</strong> ${interestResult.compoundInterest}</div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Loan Calculator */}
            {activeTab === 'loan' && (
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Loan Calculator</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
                        <div>
                            <label style={labelStyle}>Loan Amount ($)</label>
                            <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} style={inputStyle} placeholder="Enter loan amount" />
                        </div>
                        <div>
                            <label style={labelStyle}>Interest Rate (%)</label>
                            <input type="number" value={loanRate} onChange={(e) => setLoanRate(e.target.value)} style={inputStyle} placeholder="Annual interest rate" />
                        </div>
                        <div>
                            <label style={labelStyle}>Loan Term (years)</label>
                            <input type="number" value={loanTerm} onChange={(e) => setLoanTerm(e.target.value)} style={inputStyle} placeholder="Loan term in years" />
                        </div>
                    </div>
                    <button onClick={calculateLoan} style={buttonPrimaryStyle}>Calculate Loan</button>
                    {loanResult && (
                        <div style={resultStyle}>
                            <h4>Loan Results</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                                <div><strong>Monthly Payment:</strong> ${loanResult.monthlyPayment}</div>
                                <div><strong>Total Payment:</strong> ${loanResult.totalPayment}</div>
                                <div><strong>Total Interest:</strong> ${loanResult.totalInterest}</div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Investment Calculator */}
            {activeTab === 'investment' && (
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Investment Calculator</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px', marginBottom: '24px' }}>
                        <div>
                            <label style={labelStyle}>Initial Investment ($)</label>
                            <input type="number" value={initialInvestment} onChange={(e) => setInitialInvestment(e.target.value)} style={inputStyle} placeholder="Initial amount" />
                        </div>
                        <div>
                            <label style={labelStyle}>Monthly Contribution ($)</label>
                            <input type="number" value={monthlyContribution} onChange={(e) => setMonthlyContribution(e.target.value)} style={inputStyle} placeholder="Monthly addition" />
                        </div>
                        <div>
                            <label style={labelStyle}>Annual Return (%)</label>
                            <input type="number" value={investmentRate} onChange={(e) => setInvestmentRate(e.target.value)} style={inputStyle} placeholder="Expected return" />
                        </div>
                        <div>
                            <label style={labelStyle}>Investment Period (years)</label>
                            <input type="number" value={investmentYears} onChange={(e) => setInvestmentYears(e.target.value)} style={inputStyle} placeholder="Years to invest" />
                        </div>
                    </div>
                    <button onClick={calculateInvestment} style={buttonPrimaryStyle}>Calculate Investment</button>
                    {investmentResult && (
                        <div style={resultStyle}>
                            <h4>Investment Results</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                                <div><strong>Future Value:</strong> ${investmentResult.futureValue}</div>
                                <div><strong>Total Contributions:</strong> ${investmentResult.totalContributions}</div>
                                <div><strong>Total Gains:</strong> ${investmentResult.totalGains}</div>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Currency Converter */}
            {activeTab === 'currency' && (
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Currency Converter</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                        <div>
                            <label style={labelStyle}>Amount</label>
                            <input type="number" value={fromAmount} onChange={(e) => setFromAmount(e.target.value)} style={inputStyle} placeholder="Enter amount" />
                        </div>
                        <div>
                            <label style={labelStyle}>From Currency</label>
                            <select value={fromCurrency} onChange={(e) => setFromCurrency(e.target.value)} style={inputStyle}>
                                <option value="USD">USD - US Dollar</option>
                                <option value="EUR">EUR - Euro</option>
                                <option value="GBP">GBP - British Pound</option>
                                <option value="JPY">JPY - Japanese Yen</option>
                                <option value="CAD">CAD - Canadian Dollar</option>
                                <option value="AUD">AUD - Australian Dollar</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>To Currency</label>
                            <select value={toCurrency} onChange={(e) => setToCurrency(e.target.value)} style={inputStyle}>
                                <option value="USD">USD - US Dollar</option>
                                <option value="EUR">EUR - Euro</option>
                                <option value="GBP">GBP - British Pound</option>
                                <option value="JPY">JPY - Japanese Yen</option>
                                <option value="CAD">CAD - Canadian Dollar</option>
                                <option value="AUD">AUD - Australian Dollar</option>
                            </select>
                        </div>
                    </div>
                    <button onClick={convertCurrency} style={buttonPrimaryStyle}>Convert Currency</button>
                    {convertedAmount && (
                        <div style={resultStyle}>
                            <h4>Conversion Result</h4>
                            <div style={{ fontSize: '18px', textAlign: 'center' }}>
                                <strong>{fromAmount} {fromCurrency} = {convertedAmount} {toCurrency}</strong>
                            </div>
                        </div>
                    )}
                </div>
            )}

            {/* Tip Calculator */}
            {activeTab === 'tip' && (
                <div style={cardStyle}>
                    <h3 style={{ marginBottom: '20px', color: '#1f2937' }}>Tip Calculator</h3>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
                        <div>
                            <label style={labelStyle}>Bill Amount ($)</label>
                            <input type="number" value={billAmount} onChange={(e) => setBillAmount(e.target.value)} style={inputStyle} placeholder="Enter bill amount" />
                        </div>
                        <div>
                            <label style={labelStyle}>Tip Percentage (%)</label>
                            <select value={tipPercent} onChange={(e) => setTipPercent(e.target.value)} style={inputStyle}>
                                <option value="10">10%</option>
                                <option value="15">15%</option>
                                <option value="18">18%</option>
                                <option value="20">20%</option>
                                <option value="25">25%</option>
                            </select>
                        </div>
                        <div>
                            <label style={labelStyle}>Split Between</label>
                            <input type="number" value={splitPeople} onChange={(e) => setSplitPeople(e.target.value)} style={inputStyle} placeholder="Number of people" min="1" />
                        </div>
                    </div>
                    <button onClick={calculateTip} style={buttonPrimaryStyle}>Calculate Tip</button>
                    {tipResult && (
                        <div style={resultStyle}>
                            <h4>Tip Calculation</h4>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                                <div><strong>Tip Amount:</strong> ${tipResult.tipAmount}</div>
                                <div><strong>Total Bill:</strong> ${tipResult.total}</div>
                                <div><strong>Per Person:</strong> ${tipResult.perPerson}</div>
                                <div><strong>Tip Per Person:</strong> ${tipResult.tipPerPerson}</div>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

const buttonStyle = {
    padding: '12px',
    border: 'none',
    background: '#f3f4f6',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'background-color 0.2s'
};

const labelStyle = {
    display: 'block',
    marginBottom: '8px',
    fontWeight: '500',
    color: '#374151'
};

const inputStyle = {
    width: '100%',
    padding: '12px',
    border: '1px solid #d1d5db',
    borderRadius: '8px',
    fontSize: '16px'
};

const cardStyle = {
    background: 'white',
    padding: '24px',
    borderRadius: '12px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    maxWidth: '500px'
};

const displayStyle = {
    background: '#1f2937',
    color: 'white',
    padding: '16px',
    borderRadius: '8px',
    marginBottom: '16px',
    textAlign: 'right',
    fontSize: '24px',
    fontFamily: 'monospace',
    minHeight: '40px'
};

const buttonPrimaryStyle = {
    background: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '16px',
    fontWeight: '500',
    marginBottom: '24px'
};

const resultStyle = {
    background: '#f3f4f6',
    padding: '20px',
    borderRadius: '8px',
    border: '1px solid #e5e7eb'
};

export default CalculatorPage;