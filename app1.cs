using System;
using System.Collections.Generic;
using System.Linq;

class Book
{
    public string Title { get; set; }
    public string Author { get; set; }

    public Book(string title, string author)
    {
        Title = title;
        Author = author;
    }
}

class ReadingList
{
    private List<Book> books = new List<Book>();

    public int TotalBooks => books.Count;

    public void AddBook(Book book)
    {
        if (!ContainsBook(book.Title))
        {
            books.Add(book);
        }
    }

    public void RemoveBook(string title)
    {
        var bookToRemove = books.FirstOrDefault(b => b.Title.Equals(title, StringComparison.OrdinalIgnoreCase));
        if (bookToRemove != null)
        {
            books.Remove(bookToRemove);
        }
    }

    public bool ContainsBook(string title)
    {
        return books.Any(b => b.Title.Equals(title, StringComparison.OrdinalIgnoreCase));
    }

    public Book this[int index]
    {
        get
        {
            if (index >= 0 && index < books.Count)
                return books[index];
            
            throw new IndexOutOfRangeException();
        }
        set
        {
            if (index >= 0 && index < books.Count)
                books[index] = value;
            else
                throw new IndexOutOfRangeException();
        }
    }

    public Book this[string title]
    {
        get
        {
            return books.FirstOrDefault(b => b.Title.Equals(title, StringComparison.OrdinalIgnoreCase));
        }
        set
        {
            int index = books.FindIndex(b => b.Title.Equals(title, StringComparison.OrdinalIgnoreCase));
            if (index >= 0)
                books[index] = value;
            else
                books.Add(value);
        }
    }
}

class Program
{
    static void Main()
    {
        ReadingList myBooks = new ReadingList();

        myBooks.AddBook(new Book("Тіні забутих предків", "Михайло Коцюбинський"));
        myBooks.AddBook(new Book("1984", "Джордж Орвелл"));
        myBooks.AddBook(new Book("Дюна", "Френк Герберт"));

        bool hasDune = myBooks.ContainsBook("Дюна");

        Book firstBook = myBooks[0];

        myBooks["1984"] = new Book("Колгосп тварин", "Джордж Орвелл");

        myBooks.RemoveBook("Тіні забутих предків");
    }
}
