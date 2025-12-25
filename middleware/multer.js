const multer = require("multer");
const path = require("path");

const filefilter = (req, file, cb) => {
    if(file.mimetype === 'image/jpeg' || file.mimetype === 'image/png'){
        cb(null, true);
    }
    else{
        cb(new Error('Only JPEG and PNG Files are allowed'));
    }
}

const uploads = multer({
    storage: multer.diskStorage({
        destination: function (req, file, cb) {
            cb(null, path.join(__dirname, "../public/uploads"));
        },
        filename: function (req, file, cb) {
            cb(null, Date.now()  + path.extname(file.originalname));
        },
    }),
    limits: {
        fileSize: 1024 * 1024 * 5,
    },
    fileFilter: filefilter
});

module.exports = uploads;