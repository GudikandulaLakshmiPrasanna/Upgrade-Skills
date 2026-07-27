import Book from "../model/book.model.js";

//  courses and books (GET) used function
export const getBook = async (req, res) => {
  try {
    const books = await Book.find(); 
    res.status(200).json(books);
  } catch (error) {
    console.log("Error getting books:", error);
    res.status(500).json({ error: error.message });
  }
};

// new books create (POST)  used function 
// (In routes 'createBook'   without this , it will be crashed!)
export const createBook = async (req, res) => {
  try {
    const { name, title, price, category, image } = req.body;
    
    const newBook = new Book({
      name,
      title,
      price,
      category,
      image
    });

    await newBook.save();
    res.status(201).json({ message: "Book created successfully!", newBook });
  } catch (error) {
    console.log("Error creating book:", error);
    res.status(500).json({ error: error.message });
  }
};