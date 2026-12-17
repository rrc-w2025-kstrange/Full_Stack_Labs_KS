# Pixell River Financial

## Lab 5.2: Role-Based Authorization

### 1. What I wanted to change
I wanted to give different users different permissions in my application. Before this change, anyone could view entries and any logged-in user could add them, but nobody could remove a mistake. Now an administrator can delete employees and roles, while other users can only view and add entries in the application.

### 2. Tools I used
I used Clerk, which was already handling log in and log out. I added a "role" value to a user's public metadata and included it in the session token. On the back-end, Express middleware checks that token before deleting. On the front-end, a React hook reads the user's role, and Prisma removes the record from the Postgres database.

### 3. How it affects the user experience
Administrators now see a Delete button beside each employee and role, so they can fix mistakes without opening the database. Regular users and visitors do not see these buttons, which keeps their screen simple and avoids confusion. After something is deleted, the list updates right away. If the delete fails, the user sees a short error message.

### 4. How it affects my understanding of the app
I got a better understanding on the difference between logging in and having permissions. Clerk first tells the app who the user is, and then the app decides what that user may do. I also learned that hiding a button is not enough for security, because someone could still send a request directly. The back-end must always check the user's role before changing data.
