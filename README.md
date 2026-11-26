# 🔗 Linklite – Smart URL Shortener

A modern and responsive URL Shortener Web Application built using **Python Flask, SQLite, HTML, CSS, and JavaScript**.

LinkLite transforms long and complicated URLs into short, clean, and shareable links. Users can generate short URLs, copy them instantly, and access the original website through automatic redirection.

## ✨ Features

- 🔗 **URL Shortening:** Convert long URLs into unique short links.
- ⚡ **Instant Generation:** Generate short links within seconds.
- 📋 **Copy Link:** Copy shortened URLs with one click.
- ↗️ **URL Redirection:** Automatically redirect users to the original website.
- 📜 **Recent Links History:** View recently created links.
- 📊 **Link Statistics:** Display the total number of links created in the browser.
- 📱 **Responsive Design:** Works on desktop, tablet, and mobile devices.
- 🎨 **Modern UI:** Attractive gradient background, animations, and hover effects.
- 💾 **SQLite Database:** Store original URLs and their unique short codes.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Website structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Python | Backend programming |
| Flask | Backend framework and API |
| SQLite | Database management |

## 📁 Project Structure

LinkLite/
│
├── app.py
├── urls.db
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md


*Note: `urls.db` is generated automatically when the application runs and is excluded from GitHub using `.gitignore`.*

## ⚙️ Installation and Setup

### 1. Clone the repository

git clone https://github.com/karthimuru3528/Linklite.git
### 2. Navigate to the project folder

cd LinkLite
### 3. Install Flask

pip install flask
### 4. Run the application

python app.py
On Windows, you can also use:

py app.py

### 5. Open in your browser

Visit:

http://127.0.0.1:5000

Your LinkLite URL Shortener is now running locally!

## 🔄 How It Works

1. The user enters a long URL in the input field.
2. JavaScript sends the URL to the Flask backend.
3. Flask validates the URL and generates a unique six-character code.
4. The original URL and short code are stored in SQLite.
5. The application displays the shortened URL.
6. When someone visits the short URL, Flask retrieves the original URL and redirects the visitor.

## 🧪 Example

**Original URL:**

https://www.example.com/this-is-a-very-long-url

**Shortened URL:**
http://127.0.0.1:5000/aB12xY


*The generated short code will be different for each URL.*

## 🚀 Future Enhancements

- QR Code generation and download.
- URL click tracking and analytics.
- Custom short URL creation.
- User authentication and personal dashboards.
- Delete and manage shortened URLs.
- Cloud database integration.
## Web Link

[Website Link](https://github.com/karthimuru3528/Linklite.git)

##Demo video

[Demo video](https://github.com/user-attachments/assets/5653e332-e13b-4a28-b60e-a193bbafc001)

## 👨‍💻 Author

**Karthikeyan M**
2nd year AIDS student at SVCE

GitHub: (https://github.com/karthimuru3528)

## 📄 License

This project is created for educational and learning purposes.

---

⭐ If you like this project, consider giving it a star on GitHub!

**Built with ❤️ using Python Flask and Frontend Technologies.**
