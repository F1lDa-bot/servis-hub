## 2024-05-24 - Unsanitized User Input in Template Literals
**Vulnerability:** Found unescaped user properties (customer_name, notes, etc.) interpolated directly into innerHTML in consultant_booking.html.
**Learning:** Template string interpolation directly into innerHTML without intermediate escaping functions is a prevalent dangerous pattern causing DOM XSS in this vanilla JS application.
**Prevention:** Always wrap user-controlled data in an `escapeHtml` function when constructing HTML via template literals, or refactor to use `textContent` / DOM creation methods.
