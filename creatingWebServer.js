const http = require('http');
const server = http.createServer((req, res) => {
    if(req.url === '/'){
        res.end('Welcome to the Home Page');
    }
    if(req.url === '/about'){			//We look the url property to see what endpoint (page in this case) user is requesting, so deliver it.
        res.end('This is the About Page');
    }
    res.end('404 Page Not Found');

    //res.write('<h1>Hello, World!</h1>');
    //res.end();
});

server.listen(3000, () => {				//server.listen command keeps the server running. res.end() is used to end the response once finished.
    console.log('Server is listening on port 3000');
}); 
//abc