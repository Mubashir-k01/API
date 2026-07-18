  const http = require('http');

  const ser = http.createServer((req, res) => {
    console.log(req);
    res.end('Hello, World!');
  });
    const port = 3001;
    ser.listen(port,() => {
      console.log(`Server is running on http://localhost:${port}`);
    });