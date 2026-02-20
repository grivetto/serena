const ftp = require("basic-ftp");
const path = require("path");

async function uploadLandingPage() {
    const client = new ftp.Client();
    client.ftp.verbose = true;
    try {
        await client.access({
            host: "serepd.ftp.tb-hosting.com",
            user: "serenissima99it@serenissima99it",
            password: "@Nicotina_1969!!",
            secure: false
        });
        console.log("Connected to FTP successfully.");

        await client.cd("www");
        console.log("Changed directory to /www");

        const localPath = path.join(__dirname, "index.html");
        await client.uploadFrom(localPath, "index.html");
        console.log("Successfully uploaded index.html to /www directory!");

    } catch (err) {
        console.error("FTP Connection/Upload Error:", err.message);
    }
    client.close();
}

uploadLandingPage();
