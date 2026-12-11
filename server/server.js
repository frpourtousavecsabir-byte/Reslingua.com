const http = require('http');
const fs = require('fs');
const crypto = require('crypto');
const { create } = require('domain');
const path = require('path');
const { error } = require('console');

const { MongoClient } = require('mongodb');


require("dotenv").config({ path: '../.env' });

const mongo = new MongoClient(process.env.MONGODB_URI);

async function connectServerDb() {
  console.log('start connecting');
  await mongo.connect();
  console.log('connected the fucking db');
  const db = mongo.db('reslingua');
  const usersCollection = await db.collection('users');
  const sessionsCollection = await db.collection('sessions');


  return {
    usersCollection,
    sessionsCollection
  };

}
const dbPromise = connectServerDb();








const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'));
const signup = fs.readFileSync(path.join(__dirname, '..', 'indexSignUp.html'));
const css = fs.readFileSync(path.join(__dirname, '..', 'Styles', 'Reading.css'));
const cssGlobal = fs.readFileSync(path.join(__dirname, '..', 'Styles', 'Global.css'));
const script = fs.readFileSync(path.join(__dirname, '..', 'Js', 'Reading.js'));


const server = http.createServer(async (req, res) => {
  const db = await dbPromise;

  function sendRes(message) {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ message: message }));
  }

  function sendResEmail(message) {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ messageEmail: message }));
  }

  function sendResPassword(message) {
    res.setHeader('content-type', 'application/json');
    res.end(JSON.stringify({ messagePassword: message }));
  }






  async function sendHtml(file) {
    const cookie = req.headers.cookie;
    if (!cookie) {
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no cooke'
      }));
    }
    const sesCookie = cookie.split('=');
    const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })


    if (!foundSes || Date.now() >= foundSes.expiresAt) {
      console.log('connectedhh');
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no ses'
      }));
    }
    const html = fs.readFileSync(path.join(__dirname, '..', `${file}`), 'utf-8');
    res.setHeader('content-type', 'text/html');
    return res.end(html);
  }

  async function sendCss(file) {
    const cookie = req.headers.cookie;
    if (!cookie) {
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no cooke'
      }));
    }
    const sesCookie = cookie.split('=');
    const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })


    if (!foundSes || Date.now() >= foundSes.expiresAt) {
      console.log('connectedhh');
      res.statusCode = 401
      return res.end(JSON.stringify({
        error: 'no ses'
      }));
    }
    const css = fs.readFileSync(path.join(__dirname, '..', 'Styles', `${file}`), 'utf-8');
    res.setHeader('content-type', 'text/css');
    return res.end(css);
  }


  async function sendJs(file) {
    const cookie = req.headers.cookie;
    if (!cookie) {
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no cooke'
      }));
    }
    const sesCookie = cookie.split('=');
    const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })


    if (!foundSes || Date.now() >= foundSes.expiresAt) {
      console.log('connectedhh');
      res.statusCode = 401
      return res.end(JSON.stringify({
        error: 'no ses'
      }));
    }
    const js = fs.readFileSync(path.join(__dirname, '..', "Js", `${file}`), 'utf-8');
    res.setHeader('content-type', 'text/javascript');
    return res.end(js);
  }


  async function midleWare() {
    const cookie = req.headers.cookie;
    if (cookie) {
      const sesCookie = cookie.split('=');
      const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })
      if (foundSes) {
        console.log('connectedhh');
        if (Date.now() >= foundSes.expiresAt) {
          res.setHeader('content-type', 'appliaction/json');
        }
      }
    }
  }



  if (req.url === '/signUp' && req.method === 'POST') {
    console.log('enter ur data');


    let body = '';
    req.on('data', (chunck) => {
      body += chunck;
    });

    req.on('end', async () => {

      const data = JSON.parse(body);

      let user = {
        userName: '',
        email: '',
        salt: '',
        passWordHash: '',
      };
      if (data.username.trim() === '') {
        sendRes('Username is required.');
        return
      } else if (data.username.length < 3 || data.username.length > 20) {
        sendRes('This username is already taken.');
        return;
      } else {
        const foundUserName = await db.usersCollection.findOne({ userName: data.username });

        if (foundUserName) {
          sendRes('Username must be between 3 & 20 characters.');
          return
        } else {
          user.userName = data.username.trim().toLowerCase();
        }


        const foundEmail = await db.usersCollection.findOne({ email: data.email });


        if (data.email.trim() === '') {
          sendResEmail('Email is required.');
          return;

        } else if (data.email.split('@').length - 1 !== 1) {
          sendResEmail('Please enter a valid email address.');
          return;
        } else if (data.email.trim().includes(' ')) {
          sendResEmail('Email connot contain spaces');
          return;
        } else if (data.email.length > 254) {
          sendResEmail('Email is too long.');
          return;
        }
        else if (foundEmail) {
          sendResEmail('This email is already registerd.');
          return;
        } else {
          user.email = data.email.trim();
        }


        if (data.password.trim() === '') {
          sendResPassword('Password required.');
          return
        } else if (data.password.length < 8) {
          sendResPassword('Password must be at least 8 characters long.');
          return
        } else if (data.password.trim().includes(' ')) {
          sendResPassword('Password connot contain spaces.');
          return
        } else {


          let session = {
            userName: data.username.trim().toLowerCase(),
            sesId: crypto.randomBytes(16).toString('hex'),
            createdAt: new Date(),
            expiresAt: Date.now() + (2 * 24 * 60 * 60 * 1000)
          }



          await db.sessionsCollection.insertOne(session);



          //fs.writeFileSync('sessions.json', JSON.stringify(sessions));
          user.salt = crypto.randomBytes(16).toString('hex');
          crypto.scrypt(data.password, user.salt, 64, async (err, drivedKey) => {
            user.passWordHash = drivedKey.toString('hex');
            user.readingTimeMinutes = 0;

            await db.usersCollection.insertOne(user);
            // users.push(user);
            //fs.writeFileSync('users.json', JSON.stringify(users));
            res.setHeader('Set-Cookie', `sesId=${session.sesId}; Path=/; HttpOnly; Max-Age=172800; Secure; SameSite=Lax`);
            return res.end(JSON.stringify({
              success: true
            }));
          });
        }
      }
    });


  } else if (req.url === '/login' && req.method === 'POST') {

    function sendEmailLogin(message) {
      res.setHeader('content-type', 'application/json');
      return res.end(JSON.stringify({ messageEmail: message }));
    }

    function sendPasswordLogin(message) {
      res.setHeader('content-type', 'application/json');
      return res.end(JSON.stringify({ messagePassword: message }));
    }




    let body = '';
    req.on('data', (chunck) => {
      body += chunck;
    });

    req.on('end', async () => {
      const data = JSON.parse(body);
      const foundUser = await db.usersCollection.findOne({ email: data.email });


      if (!foundUser) {
        sendEmailLogin('Account not found. Please check and try again.');
        return;
      } else {
        crypto.scrypt(data.password, foundUser.salt, 64, async (err, drivedKey) => {
          const hash1 = Buffer.from(drivedKey.toString('hex'));
          const hash2 = Buffer.from(foundUser.passWordHash);
          if (crypto.timingSafeEqual(hash1, hash2)) {
            let session = {
              userName: foundUser.userName,
              sesId: crypto.randomBytes(16).toString('hex'),
              createdAt: new Date(),
              expiresAt: Date.now() + (2 * 24 * 60 * 60 * 1000)
            }

            await db.sessionsCollection.insertOne(session);
            // sessions.push(session);
            // fs.writeFileSync('sessions.json', JSON.stringify(sessions));
            res.setHeader('Set-Cookie', `sesId=${session.sesId}; Path=/; HttpOnly; Max-Age=172800; Secure;  SameSite=Lax`);
            res.end(JSON.stringify({ successAccess: true }));


          }
          else {
            sendPasswordLogin('Incorrect password.');
            console.log('not connecedted');
            return;

          }
        });
      }
    });



  } else if (req.url === '/Reading2.html' && req.method === 'GET') {
    sendHtml('Reading2.html');


  }else if (req.url === '/studentProfile.html' && req.method === 'GET') {
    sendHtml('studentProfile.html');


  }
   else if (req.url === '/cssReading2' && req.method === 'GET') {
    sendCss('Reading2.css');


  } else if (req.url === '/jsReading2' && req.method === 'GET') {
    sendJs('Reading2.js');

  
  } else if (req.url === '/textesA1.js' && req.method === 'GET') {
    sendJs('textesA1.js');

  
  } else if (req.url === '/textesA2.js' && req.method === 'GET') {
    sendJs('textesA2.js');

  
  }else if (req.url === '/studentProfile.js' && req.method === 'GET') {
    sendJs('studentProfile.js');

  }
  else if (req.url === '/textesB1.js' && req.method === 'GET') {
    sendJs('textesB1.js');

  }
   else if (req.url === '/textesB2.js' && req.method === 'GET') {
    sendJs('textesB2.js');

  }

  else if (req.url === '/Progress.html' && req.method === 'GET') {
    sendHtml('Progress.html');


  } else if (req.url === '/cssProgress' && req.method === 'GET') {
    sendCss('Progress.css');


  } else if (req.url === '/jsProgress' && req.method === 'GET') {
    sendJs('Progress.js');





  }
  else if (req.url === '/Practice.html' && req.method === 'GET') {
    sendHtml('Practice.html');


  } else if (req.url === '/cssPractice' && req.method === 'GET') {
    sendCss('Practice.css');


  } else if (req.url === '/cssStudentProfile' && req.method === 'GET') {
    sendCss('studentProfile.css');


  }
   else if (req.url === '/jsPractice' && req.method === 'GET') {
    sendJs('Practice.js');





  } else if (req.url === '/users' && req.method === 'GET') {

    const cookie = req.headers.cookie;
    if (!cookie) {
      res.statusCode = 401;
      return res.end('404, page not found');
    } else {

      const sesCookie = cookie.split('=');
      const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })
      if (!foundSes || Date.now() >= foundSes.expiresAt) {
        console.log('connectedhh');
        if (Date.now() >= foundSes.expiresAt) {
          //const users = JSON.parse(fs.readFileSync('users.json', 'utf-8'));
          res.statusCode = 401;
          return res.end('404, page not found...');
        }

      }
      res.setHeader('content-type', 'application/json');
      return res.end(JSON.stringify(
        await db.usersCollection.find(user => ({
          userName: user.userName,
          email: user.email
        })).toArray()

      )
      )
    }


  } else if (req.url === '/readingMinutes' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });

    req.on('end', async () => {
      const data = JSON.parse(body);

      const cookie = req.headers.cookie;
      if (!cookie) {
        res.statusCode = 401;
        return res.end(JSON.stringify({
          error: 'no cookie'
        }));
      }

      const sesCookie = cookie.split('=');
      const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })

      if (!foundSes || Date.now() >= foundSes.expiresAt) {
        console.log('connectedhh');
        res.statusCode = 401;
        return res.end(JSON.stringify({
          error: 'no ses'
        }));
      }
      res.setHeader('content-type', 'appliaction/json');
      const findUser = await db.usersCollection.findOne({ userName: foundSes.userName });

      if (!findUser) {
        res.statusCode = 401;
        return res.end(JSON.stringify({
          error: 'no ses'
        }));


      }
      await db.usersCollection.updateOne(
        { email: findUser.email },
        {
          $set: {
            readingTimeMinutes: data.readingTimeMinutes
          }
        }
      );
      //findUser.readingTimeMinutes = data.readingTimeMinutes;
      // fs.writeFileSync('users.json', JSON.stringify(users));

      console.log('reposne envoye post readi mintes');
      return res.end();
    });


  }
  else if (req.url === '/Minutes' && req.method === 'GET') {
    console.log('COOKIE:', req.headers.cookie);
    //console.log('SESSIONS:', sessions);

    const cookie = req.headers.cookie;
    if (!cookie) {
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no cookie'
      }));
    }
    const sesCookie = cookie.split('=');
    const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })
    if (!foundSes || Date.now() >= foundSes.expiresAt) {
      console.log('connectedhh');
      res.statusCode = 401;
      return res.end(JSON.stringify({ error: 'Invalid session' }));
    }


    const findUser = await db.usersCollection.findOne({ userName: foundSes.userName });
    if (!findUser) {
      console.log('reposne envoye min');
      res.statusCode = 401;
      return res.end(JSON.stringify({ error: 'Invalid uset' }));
    }

    res.setHeader('content-type', 'application/json');
    return res.end(JSON.stringify({
      Minutes: findUser.readingTimeMinutes || 0,
      nadirahName: findUser.userName
    }));




  } else if (req.url === '/readingMinutesProgress' && req.method === 'GET') {
    const cookie = req.headers.cookie;
    if (!cookie) {
      res.statusCode = 401;
      return res.end(JSON.stringify({ error: 'Invalid uset' }));
    }
    const sesCookie = cookie.split('=');
    const foundSes = await db.sessionsCollection.findOne({ sesId: sesCookie[1] })

    if (!foundSes || Date.now() >= foundSes.expiresAt) {
      console.log('connectedhh');
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no session'
      }));
    }

    const findUser = await db.usersCollection.findOne({ userName: foundSes.userName });
    if (!findUser) {
      res.statusCode = 401;
      return res.end(JSON.stringify({
        error: 'no user'
      }));
    }
    res.setHeader('content-type', 'application/json');
    console.log('reposne envoy readintuimeminutesde');
    return res.end(JSON.stringify(
      {
        readingTimeMinutes: findUser.readingTimeMinutes,
      }
    ));


  }
  else if (req.url === '/' && req.method === 'GET') {
    res.setHeader('content-type', 'text/html');
    return res.end(html);

  } else if (req.url === '/signup' && req.method === 'GET') {
    res.setHeader('content-type', 'text/html');
    return res.end(signup);

  } else if (req.url === '/Styles/Reading.css' && req.method === 'GET') {
    res.setHeader('content-type', 'text/css');
    return res.end(css);

  } else if (req.url === '/Styles/Global.css' && req.method === 'GET') {
    res.setHeader('content-type', 'text/css');
    return res.end(cssGlobal);

  } else if (req.url === '/Js/Reading.js' && req.method === 'GET') {
    res.setHeader('content-type', 'text/javascript');
    return res.end(script);

  } else {
    res.statusCode = 404;
    res.setHeader('content-type', 'text/plain');
    return res.end('404, page not found');
  }
});
server.listen(process.env.PORT || 3000, "0.0.0.0");



