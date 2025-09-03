// utils/generateId.js
import { v4 as uuidv4 } from 'uuid';

export const generateResponseId = () => uuidv4();

export const genTicketString = () => {
  let randCode = (Math.floor(10000000 + Math.random() * 90000000)).toString().split('');
  const randChar = String.fromCharCode(65 + Math.floor(Math.random() * 26));
  const randInx = Math.floor(Math.random() * 4);
  randCode[randInx] = randChar;
  return randCode.join('');
};
