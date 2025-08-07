
import { Problem } from './types';

export const PROBLEMS: Problem[] = [
  {
    id: 1,
    title: '1. Hello World',
    description: 'Create a file named hello-world.js and write a program to print "HELLO WORLD" to the console.',
    fileName: 'hello-world.js',
    code: `console.log("HELLO WORLD");`
  },
  {
    id: 2,
    title: '2. Create a Server',
    description: "Create a server that runs on port 3000 and responds with '<h1>Hello Node!!!!</h1>' when a request is made to http://localhost:3000.",
    fileName: 'server.js',
    code: `const http = require('http');

const hostname = '127.0.0.1';
const port = 3000;

const server = http.createServer((req, res) => {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/html');
  res.end('<h1>Hello Node!!!!</h1>\\n');
});

server.listen(port, hostname, () => {
  console.log(\`Server running at http://\${hostname}:\${port}/\`);
});`
  },
  {
    id: 3,
    title: '3. File System Operations',
    description: 'First, require the file system module. Create a file named "welcome.txt" containing "Hello Node". Then, read the content of the newly created file and log it to the console.',
    fileName: 'file-system.js',
    code: `const fs = require('fs');

// 1. Create and write to a file named "welcome.txt"
try {
  fs.writeFileSync('welcome.txt', 'Hello Node');
  console.log('File "welcome.txt" created successfully.');

  // 2. Read data from "welcome.txt"
  const data = fs.readFileSync('welcome.txt', 'utf8');
  console.log('Data from welcome.txt:', data);
} catch (err) {
  console.error('An error occurred:', err);
}`
  },
  {
    id: 4,
    title: '4. Password Generator',
    description: 'Install the "generate-password" package from npm. Then, create a function that generates a random password and logs it to the console.',
    fileName: 'password-generator.js',
    code: `// First, run: npm install generate-password
const generatePassword = require('generate-password');

function createRandomPassword() {
  const password = generatePassword.generate({
    length: 12,
    numbers: true,
    symbols: true,
    strict: true
  });
  console.log('Generated Password:', password);
}

createRandomPassword();`
  },
  {
    id: 5,
    title: '5. Email Sender',
    description: 'Install the "nodemailer" package from npm. This example shows how to configure it to send an email. For security, never hard-code credentials in your apps.',
    fileName: 'email-sender.js',
    runButtonText: 'Simulate Sending Email',
    code: `// First, run: npm install nodemailer
const nodemailer = require('nodemailer');

// WARNING: Use environment variables or a secure config for credentials.
const transporter = nodemailer.createTransport({
  service: 'gmail', // or any other email service
  auth: {
    user: 'your-email@example.com',
    pass: 'your-app-password'
  }
});

const mailOptions = {
  from: 'your-email@example.com',
  to: 'recipient@example.com',
  subject: 'Hello from Node.js!',
  text: 'This email was sent using Node.js and Nodemailer.'
};

transporter.sendMail(mailOptions, (error, info) => {
  if (error) {
    return console.log('Error:', error);
  }
  console.log('Email sent: ' + info.response);
});`
  },
];
