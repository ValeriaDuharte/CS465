Architecture
This project uses two different frontend approaches. The customer website was built with Express, HTML, JavaScript, and Bootstrap, where each page is loaded from the server. The admin side was built with Angular as a single-page application (SPA), which updates content without reloading the page. This makes managing trips faster and provides a smoother user experience.
The backend uses MongoDB because it stores data as flexible documents, making it a good choice for managing travel information that may change over time.

Functionality
JavaScript is the programming language used to build the application, while JSON is the format used to exchange data between the frontend and backend. In this project, the Angular application sends and receives trip data in JSON format through the API.
As I worked on the project, I refactored code by using Angular components and services instead of repeating code. Reusable components made the application easier to organize, update, and maintain.

Testing
I tested the API by using GET, POST, PUT, and DELETE requests to make sure data was being stored and updated correctly in MongoDB. After adding authentication, I also tested secure routes to verify that only logged-in administrators could make changes. This helped me understand how API methods, endpoints, and security work together in a full-stack application.

Reflection
This course helped me understand how the frontend, backend, and database connect to build a complete web application. I gained experience with Angular, Express, MongoDB, REST APIs, Git, and JWT authentication. I also improved my troubleshooting skills by solving issues with database connections, API routes, and authentication. Overall, I feel more confident working on full-stack applications and have gained skills that will be valuable in my future career.
