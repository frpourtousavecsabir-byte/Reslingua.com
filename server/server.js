const http = require('http');
const fs = require('fs');

let users = JSON.parse(fs.readFileSync('users.json', 'utf-8')) || [];

const html = fs.readFileSync('../index.html', 'utf-8');
const signup = fs.readFileSync('../indexSignUp.html', 'utf-8');
const css = fs.readFileSync('../Styles/Reading.css', 'utf-8');
const cssGlobal = fs.readFileSync('../Styles/Global.css', 'utf-8');
const script = fs.readFileSync('../Js/Reading.js', 'utf-8');


const server = http.createServer((req, res)=> {
  
   if(req.url === '/signUp' && req.method === 'POST') {
    console.log('enter ur data');
    let body = '';
    req.on('data', (chunck) => {
     body+= chunck;
    });
    
    req.on('end', ()=> {
      const data = JSON.parse(body);

     let user = {
      userName: data.username,
      email:data.email,
      passWord: data.password
     }
     users.push(user);
     fs.writeFileSync('users.json', JSON.stringify(users));
    });
   }

   if(req.url === '/' && req.method === 'GET') {
     res.setHeader('content-type', 'text/html');
     res.end(html);

   } else if(req.url === '/signup' && req.method === 'GET') {
     res.setHeader('content-type', 'text/html');
     res.end(signup);

   } else if (req.url === '/Styles/Reading.css' && req.method === 'GET') {
     res.setHeader('content-type', 'text/css');
     res.end(css);

   } else if (req.url === '/Styles/Global.css' && req.method === 'GET') {
     res.setHeader('content-type', 'text/css');
     res.end(cssGlobal);

   } else if(req.url === '/Js/Reading.js' && req.method === 'GET') {
     res.setHeader('content-type', 'text/javascript');
     res.end(script);

   } else {
    res.statusCode =  404;
    res.setHeader('content-type', 'text/plain');
    res.end('404, page not found');
   } 
});
server.listen(3000);



