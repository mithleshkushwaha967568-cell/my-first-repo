// Fixed password for all users
// Fixed password for all users
// Fixed password for all users
// ===== LOGIN FUNCTION =====
// ===== LOGIN FUNCTION =====
// Fixed password for all users
const fixedPassword = "IET@2025";

// ===== LOGIN FUNCTION =====
function loginUser() {
  const id = document.getElementById("studentId").value.trim();
  const pass = document.getElementById("password").value.trim();

  if (id.length !== 13 || isNaN(id)) {
    document.getElementById("error").innerText = "❌ College ID must be exactly 13 digits.";
    return false;
  }

  if (pass !== fixedPassword) {
    document.getElementById("error").innerText = "❌ Incorrect password.";
    return false;
  }

  localStorage.setItem("studentId", id);
  window.location.href = "dashboard.html";
  return false;
}

// ===== LOGOUT & NAVIGATION =====
function logout() {
  localStorage.removeItem("studentId");
  window.location.href = "index.html";
}

function goDashboard() {
  window.location.href = "dashboard.html";
}

// ===== BILL DISPLAY =====
// ===== BILL DISPLAY (REVISED) =====
// function viewBill(month) {
//   const billsDiv = document.getElementById("bill-images");
//   billsDiv.innerHTML = ""; // Clear previous images

  // --- Image Sources based on the month ---
  // In a real application, you'd use a more complex mapping or dynamic URLs.
//   // Here, we'll just display s1, s2, s3, s4 regardless of the month for simplicity,
//   // but we can add the month name to the alt text for context.
  
//   // Array of image URLs you want to display (s1, s2, s3, s4)
//   // **NOTE:** You must replace these placeholders with your actual image URLs.
//   const imageSources = [
//     "S1.png", // Replace with actual URL for s1
//     "S2.png", // Replace with actual URL for s2
//     "S3.png", // Replace with actual URL for s3
//     "S4.png",  // Replace with actual URL for s4
//     "S5.png"
//   ];


//   // Loop through the array and create an <img> element for each source
//   imageSources.forEach((src, index) => {
//     const img = document.createElement("img");
//     img.src = src;
//     img.alt = `${month} Bill - Image s${index + 1}`; // e.g., "January Bill - Image s1"
    
//     // Add a class for styling if needed
//     img.classList.add('bill-image'); 
    
//     billsDiv.appendChild(img);
//   });
// }
// ===== COMPLAINTS =====
function submitComplaint() {
  const type = document.getElementById("complaintType").value;
  const text = document.getElementById("complaintText").value.trim();

  if (!text) {
    document.getElementById("complaintMsg").innerText = "⚠️ Please enter complaint details.";
    return;
  }

  const complaints = JSON.parse(localStorage.getItem("complaints")) || [];
  complaints.push({ type, text, date: new Date().toLocaleString() });
  localStorage.setItem("complaints", JSON.stringify(complaints));

  document.getElementById("complaintMsg").innerText = "✅ Complaint submitted successfully!";
  document.getElementById("complaintText").value = "";
}

// ===== SUGGESTIONS =====
function submitSuggestion() {
  const text = document.getElementById("suggestionText").value.trim();

  if (!text) {
    document.getElementById("suggestionMsg").innerText = "⚠️ Please enter your suggestion.";
    return;
  }

  const suggestions = JSON.parse(localStorage.getItem("suggestions")) || [];
  suggestions.push({ text, date: new Date().toLocaleString() });
  localStorage.setItem("suggestions", JSON.stringify(suggestions));

  document.getElementById("suggestionMsg").innerText = "✅ Suggestion submitted successfully!";
  document.getElementById("suggestionText").value = "";
}
