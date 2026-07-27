import Book from "../model/book.model.js";

// 🎯 1. కోర్సులు/బుక్స్ ని గెట్ (GET) చేసే ఫంక్షన్
export const getBook = async (req, res) => {
  try {
    const books = await Book.find(); 
    res.status(200).json(books);
  } catch (error) {
    console.log("Error getting books:", error);
    res.status(500).json({ error: error.message });
  }
};

// 🎯 2. కొత్త బుక్స్ ని క్రియేట్ (POST) చేసే ఫంక్షన్ 
// (నీ రౌట్స్ లో 'createBook' అడిగింది ఇందుకే అన్నా, ఇది లేకపోవడం వల్లే క్రాష్ అయింది!)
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