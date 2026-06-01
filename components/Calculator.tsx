'use client';

import React, { useState } from 'react';
import CalculatorSection from './CalculatorSection';
import ConsoleOutput from './ConsoleOutput';
import {
  Add,
  substract,
  multiply,
  greetUser,
  logMessage,
  sumAll,
  calculate,
} from '@/lib/calculatorUtils';

interface LogItem {
  id: string;
  message: string;
}

export default function Calculator() {
  const [logs, setLogs] = useState<LogItem[]>([]);

  // Input states
  const [addNum1, setAddNum1] = useState('');
  const [addNum2, setAddNum2] = useState('');
  const [addResult, setAddResult] = useState('');

  const [subNum1, setSubNum1] = useState('');
  const [subNum2, setSubNum2] = useState('');
  const [subResult, setSubResult] = useState('');

  const [mulNum1, setMulNum1] = useState('');
  const [mulNum2, setMulNum2] = useState('');
  const [mulResult, setMulResult] = useState('');

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [greetResult, setGreetResult] = useState('');

  const [message, setMessage] = useState('');
  const [logResult, setLogResult] = useState('');

  const [numbersInput, setNumbersInput] = useState('');
  const [sumResult, setSumResult] = useState('');

  const [calcNum1, setCalcNum1] = useState('');
  const [calcNum2, setCalcNum2] = useState('');
  const [calcResult, setCalcResult] = useState('');

  // Utility function to add logs
  const addLog = (message: string) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
    
    setLogs((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        message,
        timestamp,
      },
    ]);
  };

  // Utility function to clear logs
  const handleClearLogs = () => {
    setLogs([]);
  };

  // Utility function to update/refresh logs
  const handleUpdateLogs = () => {
    if (logs.length > 0) {
      addLog(`✨ Console refreshed at ${new Date().toLocaleTimeString()}`);
    }
  };

  // 1. Add Function
  const handleAdd = () => {
    const num1 = parseFloat(addNum1);
    const num2 = parseFloat(addNum2);

    if (isNaN(num1) || isNaN(num2)) {
      setAddResult('❌ Please enter valid numbers');
      return;
    }

    const result = Add(num1, num2);
    setAddResult(`✅ Result: ${result}`);
    addLog(`Add(${num1}, ${num2}) = ${result}`);
  };

  // 2. Subtract Function
  const handleSubtract = () => {
    const num1 = parseFloat(subNum1);
    const num2 = parseFloat(subNum2);

    if (isNaN(num1) || isNaN(num2)) {
      setSubResult('❌ Please enter valid numbers');
      return;
    }

    const result = substract(num1, num2);
    setSubResult(`✅ Result: ${result}`);
    addLog(`substract(${num1}, ${num2}) = ${result}`);
  };

  // 3. Multiply Function
  const handleMultiply = () => {
    const num1 = parseFloat(mulNum1);
    const num2 = parseFloat(mulNum2);

    if (isNaN(num1) || isNaN(num2)) {
      setMulResult('❌ Please enter valid numbers');
      return;
    }

    const result = multiply(num1, num2);
    setMulResult(`✅ Result: ${result}`);
    addLog(`multiply(${num1}, ${num2}) = ${result}`);
  };

  // 4. Greet User Function
  const handleGreet = () => {
    if (!firstName.trim()) {
      setGreetResult('❌ Please enter a first name');
      return;
    }

    const result = greetUser(firstName, lastName || undefined);
    setGreetResult(`✅ ${result}`);
    addLog(
      `greetUser('${firstName}'${lastName ? `, '${lastName}'` : ''}) = ${result}`
    );
  };

  // 5. Log Message Function
  const handleLog = () => {
    if (!message.trim()) {
      setLogResult('❌ Please enter a message');
      return;
    }

    logMessage(message);
    setLogResult('✅ Message logged to console');
    addLog(`logMessage('${message}')`);
  };

  // 6. Sum All Function
  const handleSumAll = () => {
    if (!numbersInput.trim()) {
      setSumResult('❌ Please enter numbers');
      return;
    }

    const numbers = numbersInput
      .split(',')
      .map((num) => parseFloat(num.trim()))
      .filter((num) => !isNaN(num));

    if (numbers.length === 0) {
      setSumResult('❌ Please enter valid numbers');
      return;
    }

    const result = sumAll(...numbers);
    setSumResult(`✅ Result: ${result}`);
    addLog(`sumAll(${numbers.join(', ')}) = ${result}`);
  };

  // 7. Calculate with Callback Function
  const handleCalculate = () => {
    const num1 = parseFloat(calcNum1);
    const num2 = parseFloat(calcNum2);

    if (isNaN(num1) || isNaN(num2)) {
      setCalcResult('❌ Please enter valid numbers');
      return;
    }

    calculate(num1, num2, (result) => {
      setCalcResult(`✅ Result: ${result}`);
      addLog(`calculate(${num1}, ${num2}, callback) → Callback result: ${result}`);
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-6">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h1 className="text-4xl font-bold text-center text-gray-800 mb-8">
            🧮 TypeScript Calculator Utility
          </h1>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* 1. Add Function */}
            <CalculatorSection title="Add (Named Function)" emoji="1️⃣">
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="First number"
                value={addNum1}
                onChange={(e) => setAddNum1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Second number"
                value={addNum2}
                onChange={(e) => setAddNum2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleAdd}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Add
              </button>
            </div>
            {addResult && (
              <p
                className={`text-center font-semibold ${
                  addResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {addResult}
              </p>
            )}
          </CalculatorSection>

          {/* 2. Subtract Function */}
          <CalculatorSection title="Subtract (Anonymous Function)" emoji="2️⃣">
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="First number"
                value={subNum1}
                onChange={(e) => setSubNum1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Second number"
                value={subNum2}
                onChange={(e) => setSubNum2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSubtract}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Subtract
              </button>
            </div>
            {subResult && (
              <p
                className={`text-center font-semibold ${
                  subResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {subResult}
              </p>
            )}
          </CalculatorSection>

          {/* 3. Multiply Function */}
          <CalculatorSection title="Multiply (Arrow Function)" emoji="3️⃣">
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="First number"
                value={mulNum1}
                onChange={(e) => setMulNum1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Second number"
                value={mulNum2}
                onChange={(e) => setMulNum2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleMultiply}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Multiply
              </button>
            </div>
            {mulResult && (
              <p
                className={`text-center font-semibold ${
                  mulResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {mulResult}
              </p>
            )}
          </CalculatorSection>

          {/* 4. Greet User Function */}
          <CalculatorSection
            title="Greet User (Optional & Default Parameter)"
            emoji="4️⃣"
          >
            <div className="grid grid-cols-2 gap-3 mb-4">
              <input
                type="text"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Last Name (optional)"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              onClick={handleGreet}
              className="w-full px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold mb-4"
            >
              Greet
            </button>
            {greetResult && (
              <p
                className={`text-center font-semibold ${
                  greetResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {greetResult}
              </p>
            )}
          </CalculatorSection>

          {/* 5. Log Message Function */}
          <CalculatorSection title="Log Message (Void Return Type)" emoji="5️⃣">
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                placeholder="Enter a message to log"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleLog}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Log
              </button>
            </div>
            {logResult && (
              <p
                className={`text-center font-semibold ${
                  logResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {logResult}
              </p>
            )}
          </CalculatorSection>

          {/* 6. Sum All Function */}
          <CalculatorSection title="Sum All (Rest Parameters)" emoji="6️⃣">
            <div className="flex gap-3 mb-4">
              <input
                type="text"
                placeholder="Enter numbers separated by commas (e.g., 1,2,3,4,5)"
                value={numbersInput}
                onChange={(e) => setNumbersInput(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleSumAll}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Sum All
              </button>
            </div>
            {sumResult && (
              <p
                className={`text-center font-semibold ${
                  sumResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {sumResult}
              </p>
            )}
          </CalculatorSection>

          {/* 7. Calculate with Callback Function */}
          <CalculatorSection title="Calculate (Callback Function)" emoji="7️⃣">
            <div className="flex gap-3 mb-4">
              <input
                type="number"
                placeholder="First number"
                value={calcNum1}
                onChange={(e) => setCalcNum1(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Second number"
                value={calcNum2}
                onChange={(e) => setCalcNum2(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <button
                onClick={handleCalculate}
                className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition font-semibold"
              >
                Calculate
              </button>
            </div>
            {calcResult && (
              <p
                className={`text-center font-semibold ${
                  calcResult.includes('❌') ? 'text-red-500' : 'text-green-600'
                }`}
              >
                {calcResult}
              </p>
            )}
            </CalculatorSection>
          </div>

          {/* Console Output */}
          <ConsoleOutput logs={logs} onClearLogs={handleClearLogs} onUpdateLogs={handleUpdateLogs} />
        </div>
      </div>
    </div>
  );
}
