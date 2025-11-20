const http = require("http");
const fs = require("fs");



const myServer = http.createServer((req, res) => {
    let text = `\n[${new Date().toLocaleString()}] server started successfully and requested page : ${req.url}`
    if (req.url == "/") {
        res.write("<h1>Welcome To Home Page !!</h1>")
        res.end(`<p style="font-size:20px">All Pages Here...</p>
            <nav>
                <a href="/about" style="margin-right: 16px;">About</a>
                <a href="/contact" style="margin-right: 16px;">Contact</a>
                <a href="/skill" style="margin-right: 16px;">Skills</a>
            </nav>`)
    } else if (req.url === "/about") {
        res.write("<h1>This Is My About Page....</h1>\n")
        res.end(`<p style="font-size:15px"> BCA graduate currently pursuing a Full Stack Development course at Red & White Skill Education. Skilled in front-end technologies, Quick learner, team player, and passionate about building scalable and user-friendly web applications. Seeking opportunities to grow in a tech-driven environment. </p>`)
    } else if (req.url === "/contact") {
        res.end("<h1>This Is My Contact Page....</h1>\n")
    } else if (req.url === "/skill") {
        res.write("<h1>This Is My Skill Page....</h1>\n")
        res.end(`
        <h1>Languages :</h1>
        <ul style="list-style-type: circle;">
            <li>HTML</li>
            <li>CSS</li>
            <li>Javascript</li>
        </ul>
        <h1>Frameworks & Library :</h1>
        <ul style="list-style-type: circle;">
            <li>Bootstrap</li>
            <li>Jquery</li>
            <li>React-Js</li>
        </ul>
        <h1>Core Concepts :</h1>
        <ul style="list-style-type: circle;">
            <li>Data Structure & Algorithm</li>
            <li>C++</li>
        </ul>
        `)
    } else {
        res.end("Not Valid Page !!!")
    }
    fs.appendFile("logs.txt", text, (error) => { 
        console.log(error)
    })
})

const PORT = 7000;
myServer.listen(PORT, () => {
    console.log(`Server is Running on This Port : ${PORT}`)
})