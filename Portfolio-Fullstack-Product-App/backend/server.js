require('dotenv').config();

const path = require('path');
const express = require('express');
const bodyparser = require('body-parser');
const app = express();
const mysql = require('mysql2');
const cors = require('cors');
const multer = require('multer');


const conn = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});


//connect to database
conn.connect((err) => {
  if (err) throw err;
  console.log('Mysql Connected...');
});


app.use('/upload', express.static('upload'));
app.use(bodyparser.urlencoded({ extended: false }));
app.use(bodyparser.json());

app.use(cors())





app.get('/getcategories', (req, res) => {
  let sql = "SELECT * from category";
  let query = conn.query(sql, (err, mydata) => {
    if (err) throw err;
    res.json(mydata);
  });

});


app.get('/getsubcategories', (req, res) => {
  let sql = "SELECT * from subcategory";
  let query = conn.query(sql, (err, mydata) => {
    if (err) throw err;
    res.json(mydata);
  });
});





app.get('/getpro', (req, res) => {
  let sql = "SELECT * from products";
  let query = conn.query(sql, (err, mydata) => {
    if (err) throw err;
    res.json(mydata);
  });

});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'upload/');
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + file.originalname);
  }
})

// console.log(docName);

const upload = multer({ storage: storage });


app.post('/saveproduct', upload.fields([
  { name: 'img1', maxCount: 1 },
  { name: 'img2', maxCount: 1 },
  { name: 'img3', maxCount: 1 }
]), (req, res) => {
  let imagePaths = {
    img1: req.files['img1'] ? req.files['img1'][0].path : null,
    img2: req.files['img2'] ? req.files['img2'][0].path : null,
    img3: req.files['img3'] ? req.files['img3'][0].path : null
  };

  let sql = `INSERT INTO products (category, subcategory, productName, productCompany, productPrice, productPriceBeforeDiscount, productDescription, shippingCharge, productAvailability,productImage1, productImage2, productImage3) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  let values = [
    req.body.category,
    req.body.subCategory,
    req.body.productName,
    req.body.productCompany,
    req.body.Price,
    req.body.Price2,
    req.body.description,
    req.body.charge,
    req.body.productAvailability,
    imagePaths.img1,
    imagePaths.img2,
    imagePaths.img3
  ];

  conn.query(sql, values, (err, result) => {
    if (err) throw err;
    res.json({ 'success': 'product inserted' });
  });
});


app.post('/upadatePro', upload.fields([
  { name: 'img1', maxCount: 1 },
  { name: 'img2', maxCount: 1 },
  { name: 'img3', maxCount: 1 }
]), (req, res) => {
  let imagePaths = {
    img1: req.files['img1'] ? req.files['img1'][0].path : null,
    img2: req.files['img2'] ? req.files['img2'][0].path : null,
    img3: req.files['img3'] ? req.files['img3'][0].path : null
  };

  // let sql = INSERT INTO products (category, subcategory, productName, productCompany, productPrice, productPriceBeforeDiscount, productPriceAfterDiscount, productDescription, shippingCharge, productAvailability, img1, img2, img3) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
  let sql = `update products set category=?, subcategory=?, productName=?, productCompany=?, productPrice=?, productPriceBeforeDiscount=?, productPriceAfterDiscount=?, productDescription=?, shippingCharge=?, productAvailability=?, productImage1=?, productImage2=?, productImage3=? where id=?`;

  let values = [
     req.body.category,
    req.body.subcategory,
    req.body.productName,
    req.body.productCompany,
    req.body.productPrice,
    req.body.productPriceBeforeDiscount,
    req.body.productPriceAfterDiscount,
    req.body.productDescription,
    req.body.shippingCharge,
    req.body.productAvailability,
    imagePaths.img1,
    imagePaths.img2,
    imagePaths.img3,
    req.body.bid
  ];

  conn.query(sql, values, (err, result) => {
    if (err) throw err;
    res.json({ 'success': 'product inserted' });
  });
});




app.post('/savecat',(req, res)=>{
  let sql = "insert into category(categoryName, categoryDescription) values('" + req.body.category+ "', '" + req.body.description+ "')";
  conn.query(sql, (err, mydata)=>{
    if(err) throw err;
    res.json({'success':'Category Created!'})
  })
})

app.post('/prodelete',(req, res)=>{
  let sql = "delete from products where id="+req.body.id;
  conn.query(sql, (err, mydata)=>{
    if(err) throw err;
    res.json({'success':'Product Deleted!'})
  })
})

// app.post('/savesubcat',(req, res)=>{
//   let sql = "insert into subcategory(subcategory) values('" + req.body.scategory+ "')";
//   conn.query(sql, (err, mydata)=>{
//     if(err) throw err;
//     res.json({'success':'Sub Category Created!'})
//   })
// })
// app.post('/savesubcat', (req, res) => {
//   console.log("BODY:", req.body); // MUST SHOW VALUE

//   const { scategory } = req.body;

//   if (!scategory) {
//     return res.status(400).json({ error: "subcategory required" });
//   }

//   let sql = "INSERT INTO subcategory (subcategory) VALUES (?)";
//   conn.query(sql, [scategory], (err) => {
//     if (err) throw err;
//     res.json({ success: "Sub Category Created!" });
//   });
// });
// app.post('/savesubcat', (req, res) => {
//   const { subcategory } = req.body;

//   console.log("REQ BODY:", req.body);

//   if (!subcategory || subcategory === "undefined") {
//     return res.status(400).json({ error: "Invalid subcategory" });
//   }

//   const sql = "INSERT INTO subcategory (subcategory) VALUES (?)";
//   conn.query(sql, [subcategory], (err) => {
//     if (err) throw err;
//     res.json({ success: "Saved" });
//   });
// });

app.post("/savesubcat", (req, res) => {
  const { subcategory } = req.body;

  if (!subcategory) {
    return res.status(400).send("Subcategory is required");
  }

  const sql = "INSERT INTO subcategory (subcategory) VALUES (?)";
  conn.query(sql, [subcategory], (err, result) => {
    if (err) return res.status(500).send(err);
    res.send({ success: true, id: result.insertId });
  });
});

//server listening
app.listen(8000, () => {
  console.log('Server is running at port 8000');
});





















// const path = require('path');
// const express = require('express');
// const bodyparser = require('body-parser');
// const app = express();
// const mysql = require('mysql2');
// const cors = require('cors')
// const conn = mysql.createConnection({
//   host: 'localhost',
//   user: 'root',
//   password: 'root',
//   database: 'project_shop'
// });

// //connect to database
// conn.connect((err) => {
//   if (err) throw err;
//   console.log('Mysql Connected...');
// });


// app.set('view engine', 'ejs');
// app.set('views', path.join(__dirname, 'views'));

// app.use(bodyparser.urlencoded({ extended: false }));
// app.use(bodyparser.json());

// app.use(cors())







// //route for homepage
// app.get('/', (req, res) => {
//   let sql = "SELECT * FROM product";
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json(mydata);
//   });

// });


// app.post('/saveproduct', (req, res) => {


//   let sql = "insert into product(name,price,qty) values('" + req.body.name + "'," + req.body.price + "," + req.body.qty + ")";
//   console.log(sql);
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json("{'success':'product inserted'}")
//   });

// })
// app.post('/deleteproduct', (req, res) => {
//   let sql = "delete from product where id=" + req.body.id;
//   console.log(sql);
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json('record deleted')
//   });
// });
// // app.post('/editproduct/:id',(req,res)=>{
// //   let id=req.params.id
// // let sql='select * from product where id='+id;
// // console.log(sql);
// // let query=conn.query(sql,(err,mydata)=>{
// //   if(err) throw err;
// //   res.json(mydata)
// // });

// // });
// app.post('/updateproduct', (req, res) => {
//   let id = req.body.id;
//   let name = req.body.name;
//   let price = req.body.price;
//   let qty=req.body.qty;

//   let sql = "update product set name='" + req.body.name + "', price=" + req.body.price + ", qty="+req.body.qty+" where id=" + req.body.id;
//   console.log(sql);
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json('record udated')
//   });

// })

// app.get('/cat', (req, res) => {
//   let sql = "SELECT * FROM category";
//   let query = conn.query(sql, (err, mydata) => {

//     if (err) throw err;
//     res.json(mydata);
//   });


// });
// app.post('/save', (req, res) => {

//   let sql = "insert into category(categoryName,categoryDescription) values('" +req.body.category+ "','" +req.body.description+"')";
//   console.log(sql);
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json("{'success':'product inserted'}")
//   });
  

// })

// app.get('/subcat', (req, res) => {
//   let sql = "SELECT * FROM subcategory";
//   let query = conn.query(sql, (err, mydata) => {

//     if (err) throw err;
//     res.json(mydata);
//   });

// });

// app.post('/saveproducts', (req, res) => {

//   let sql = "insert into subcategory(subcategory) values('" +req.body.category+ "')";
//   console.log(sql);
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json("{'success':'product inserted'}")
//   });

// })
// app.get('/ca', (req, res) => {
//   let sql = "SELECT * FROM products";
//   let query = conn.query(sql, (err, mydata) => {

//     if (err) throw err;
//     res.json(mydata);
//   });

// });
// app.post('/saveca', (req, res) => {

//   let sql = "insert into products(category,subcategory,productName,productCompany,productPrice,productPriceBeforeDiscount,productDescription,shippingCharge,productAvailability ) values('" +req.body.category+ "','" +req.body.subCategory+ "','" +req.body.productName+ "','"+req.body.productCompany+"'," +req.body.Price+ "," +req.body.Price2+ ",'" +req.body.description+ "'," +req.body.charge+ ",'" +req.body.productAvailability+ "')"
//   console.log(sql);
//   let query = conn.query(sql, (err, mydata) => {
//     if (err) throw err;
//     res.json("{'success':'product inserted'}")
//   });

// })




// //server listening
// app.listen(8000, () => {
//   console.log('Server is running at port 8000');
// });\
