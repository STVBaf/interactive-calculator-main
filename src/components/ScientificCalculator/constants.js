// components/ScientificCalculator/constants.js

export const scientificButtons = [
    // 第一行：三角函数
    { label: 'sin', value: 'sin(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'cos', value: 'cos(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'tan', value: 'tan(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'asin', value: 'asin(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'acos', value: 'acos(', action: 'function', theme: 'primary', variant: 'outline' },
    
    // 第二行：对数和指数
    { label: 'ln', value: 'log(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'log', value: 'log10(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'e<sup>x</sup>', value: 'exp(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: '10<sup>x</sup>', value: '10^(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'x<sup>y</sup>', value: '^', action: 'operator', theme: 'primary', variant: 'outline' },
    
    // 第三行：根号和阶乘
    { label: '√', value: 'sqrt(', action: 'function', theme: 'primary', variant: 'outline' },
    { label: 'x²', value: '^2', action: 'operator', theme: 'primary', variant: 'outline' },
    { label: 'x³', value: '^3', action: 'operator', theme: 'primary', variant: 'outline' },
    { label: '1/x', value: '^(-1)', action: 'operator', theme: 'primary', variant: 'outline' },
    { label: '|x|', value: 'abs(', action: 'function', theme: 'primary', variant: 'outline' },
    
    // 第四行：常数
    { label: 'π', value: 'pi', action: 'constant', theme: 'success', variant: 'outline' },
    { label: 'e', value: 'e', action: 'constant', theme: 'success', variant: 'outline' },
    { label: 'mod', value: '%', action: 'operator', theme: 'primary', variant: 'outline' },
    { label: 'n!', value: '!', action: 'operator', theme: 'primary', variant: 'outline' },
    { label: 'EXP', value: 'e', action: 'constant', theme: 'success', variant: 'outline' },
  ];
  
  export const functionButtons = [
    { label: 'C', action: 'clear', theme: 'danger', variant: 'outline' },
    { label: 'CE', action: 'clearEntry', theme: 'warning', variant: 'outline' },
    { label: '⌫', action: 'backspace', theme: 'default', variant: 'outline' },
    { label: '÷', value: '/', action: 'operator', theme: 'primary', variant: 'outline' },
  ];
  
  export const numberButtons = [
    // 数字 7-9
    { label: '7', value: '7', action: 'number', class: 'n7' },
    { label: '8', value: '8', action: 'number', class: 'n8' },
    { label: '9', value: '9', action: 'number', class: 'n9' },
    { label: '×', value: '*', action: 'operator', theme: 'primary', variant: 'outline' },
    
    // 数字 4-6
    { label: '4', value: '4', action: 'number', class: 'n4' },
    { label: '5', value: '5', action: 'number', class: 'n5' },
    { label: '6', value: '6', action: 'number', class: 'n6' },
    { label: '−', value: '-', action: 'operator', theme: 'primary', variant: 'outline' },
    
    // 数字 1-3
    { label: '1', value: '1', action: 'number', class: 'n1' },
    { label: '2', value: '2', action: 'number', class: 'n2' },
    { label: '3', value: '3', action: 'number', class: 'n3' },
    { label: '+', value: '+', action: 'operator', theme: 'primary', variant: 'outline' },
    
    // 0、小数点与括号
    { label: '0', value: '0', action: 'number', class: 'zero' },
    { label: '.', value: '.', action: 'number' },
    { label: '(', value: '(', action: 'bracket', class: 'lparen' },
    { label: ')', value: ')', action: 'bracket', class: 'rparen' },
    { label: '=', action: 'equals', theme: 'success', class: 'equals' },
  ];