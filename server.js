const http=require("http")

const users= [
    {
      id: 1, name: "Admin", level: 99

    }
]
const server = http.createServer(req,res=>{

console.log(`Received ${req.method} request for ${req.url}`);
    res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*'); // Allows browser fetching

  //ROUTING
  if(req.url==='/' && req.method==='Get')
  {
    res.writeHead(200);
    res.end(JSON.stringify(users));


  }
  else if (req.url === '/api/users' && req.method === 'POST') {
    let body = '';
    // 2. STREAMS: Listening for data chunks
    req.on('data',(chunks)=>{
        body+=chunk.toString();
    });
// 3. ASSEMBLY: When the stream finishes
    req.on('end', () => {
      try {
        const newUser = JSON.parse(body); // Turn string back into Object)
if(!newUser.name) {
            res.writeHead(400); // 400 = Bad Request
            return res.end(JSON.stringify({ error: "Name is required" }));
        }// Add to our "Database"
        newUser.id = users.length + 1;
        users.push(newUser);
        
        res.writeHead(201);
        res.end(JSON.stringify({ message: "Success!", user: newUser }));
} catch (error) {
        res.writeHead(400);
        res.end(JSON.stringify({ error: "Invalid JSON data" }));
      }
    });
  }
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});
server.listen(3000,()=>
 console.log("listening on port 3000``"))