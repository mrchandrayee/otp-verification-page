# OTP Verification Page

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/otp-verification-page/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive OTP verification page recreated from the uploaded screen recording.

## Features
- Four single-character numeric OTP fields
- Automatic focus to the next field
- Backspace and arrow-key navigation
- Paste a complete four-digit code
- Verify and resend interactions
- Accessible labels and live feedback
- Responsive layout

## Run
No dependencies or build step are required.

```bash
python3 -m http.server 8000
```

Visit http://localhost:8000.

## Demo
Use **4567** to verify successfully. Any other four-digit code displays an error. The resend action resets the inputs and shows the demo code.

## Source extraction note
The video visibly shows the OTP HTML structure, a CSS `.container` and `input` styling, and JavaScript that moves focus to the next input on keyup. The recording is too small to read every line of the original source reliably. This runnable project preserves the visible structure and styling direction while completing the interactions (including validation, paste, keyboard navigation, and resend) as a functional recreation. It is not claimed to be the exact original source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
