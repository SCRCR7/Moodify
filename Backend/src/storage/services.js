const ImageKit = require('@imagekit/nodejs');
const {toFile} = require('@imagekit/nodejs');
const client = new ImageKit({
  privateKey: process.env.IMAGKIT_PRIVATE_KEY, // This is the default and can be omitted
});


async function uploadFile(file,fileName){
    const response = await client.files.upload({
  file: await toFile(Buffer.from(file)),
  fileName: fileName,
  folder:"/songs"
});

return response
}

module.exports = uploadFile