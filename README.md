# LocalStorage & SessionStorage Demo

This is a small demo project showing how to use **Session Storage** (or Local Storage) in JavaScript to temporarily save data in the browser and display it in an interactive list.

---

## Features

1. **Add Data**
   - Two input fields: `Key` and `Value`.
   - Pressing the **Save** button stores the data in **sessionStorage**.
   - If the key is empty, an alert is shown.
   - If the value is empty, an alert is shown.
   - If the key already exists in sessionStorage, it will not overwrite it, and an alert is shown.

2. **Display Data**
   - All data in sessionStorage is displayed in a `<ul>` list on the page.
   - Each list item shows `Key : Value`.
   - If sessionStorage is empty, a message "No data in sessionStorage" is displayed.

3. **Delete Data**
   - Click on a list item to delete it individually.
   - There is also a **Clear Data** button to remove all data at once.

4. **Ignore Unwanted Keys**
   - The key `GDPR_REMOVAL_FLAG` is ignored and not shown in the list.

---

## Code Structure

- **HTML:** Contains the input form, the clear button, and a div for displaying data.
- **CSS:** Provides simple styling for the form and list.
- **JavaScript:** Handles adding, displaying, and deleting data from sessionStorage.

---

## How to Use

1. Open `index.html` in a browser.
2. Enter a `Key` and a `Value` and click **Save**.
3. The data will appear below the form.
4. You can delete individual items by clicking on them or remove all data using the **Clear Data** button.
5. Note: Data stored in **sessionStorage** will be lost after closing the browser (unlike LocalStorage, which persists data).

---

## Notes

- You can modify the project to use **LocalStorage** instead of SessionStorage to persist data even after closing the browser.
- This project is a simple example of **CRUD operations** (Create, Read, Delete) using the Web Storage API.
