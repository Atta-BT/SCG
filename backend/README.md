# Backend Documentation

This README file provides an overview of the backend setup and usage for the my-react-vite-tailwind-app project.

## Project Structure

The backend is organized as follows:

```
backend/
├── public/
│   └── index.php          # Entry point for the PHP backend
├── src/
│   ├── controllers/       # Contains controller classes for handling requests
│   │   └── AuctionController.php
│   ├── routes/            # Defines API routes
│   │   └── api.php
│   └── config/            # Configuration files
│       └── config.php
├── composer.json          # Composer dependencies and autoloading
└── README.md              # This documentation file
```

## Requirements

- PHP 7.4 or higher
- Composer for dependency management

## Installation

1. Navigate to the backend directory:

   ```
   cd backend
   ```

2. Install the required dependencies using Composer:

   ```
   composer install
   ```

## Usage

- The backend can be accessed via the `public/index.php` file, which serves as the entry point for handling incoming requests.
- API routes are defined in `src/routes/api.php` and linked to their respective controller methods in `src/controllers/AuctionController.php`.

## Configuration

- Database connection and other configuration settings can be found in `src/config/config.php`. Make sure to update this file with your database credentials.

## Running the Backend

To run the backend, you can use the built-in PHP server:

```
php -S localhost:8000 -t public
```

You can then access the API at `http://localhost:8000`.

## Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the backend.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.