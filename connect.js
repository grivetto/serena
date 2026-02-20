const ftp = require("basic-ftp");

async function connectAndList() {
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
        const list = await client.list();
        console.log("Directory contents:");
        list.forEach(item => {
            console.log(`- ${item.name} (${item.isDirectory ? 'Directory' : 'File'})`);
        });
    } catch(err) {
        console.error("FTP Connection Error:", err.message);
    }
    client.close();
}

connectAndList();
