# SplitBill by Kodetama

## Overview
SplitBill by Kodetama is a web application designed to simplify the process of splitting bills among friends or colleagues. The application allows users to upload invoice images, which are processed through an n8n webhook for Optical Character Recognition (OCR) to extract relevant data. Users can then review the parsed invoice and manage shared expenses efficiently.

## Features
- **Image Upload**: Users can upload invoice images or use their camera to capture them directly.
- **OCR Processing**: The application integrates with n8n to process images and extract invoice data.
- **Expense Sharing**: Users can input shared items and calculate totals for splitting bills.
- **Responsive Design**: Built with TailwindCSS for a modern and responsive user interface.

## Technologies Used
- **Node.js**: Backend server environment.
- **Express**: Web framework for building the application.
- **EJS**: Templating engine for rendering views.
- **TailwindCSS**: Utility-first CSS framework for styling.
- **n8n**: Workflow automation tool for processing invoice images.

## Installation
1. Clone the repository:
   ```
   git clone https://github.com/yourusername/splitbill-by-kodetama.git
   ```
2. Navigate to the project directory:
   ```
   cd splitbill-by-kodetama
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. Create a `.env` file based on the `.env.example` template and configure your environment variables, including the n8n webhook URL.
5. Start the application:
   ```
   npm start
   ```

## Usage
- Access the application in your web browser at `http://localhost:3000`.
- Upload an invoice image or take a photo using your device.
- Review the parsed invoice data and manage shared expenses.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License. See the LICENSE file for more details.