// js/auth.js
class Auth {
  constructor() {
    this.users = JSON.parse(localStorage.getItem("users")) || [];
    this.currentUser = JSON.parse(localStorage.getItem("currentUser")) || null;
    this.init();
  }

  init() {
    this.updateUI();
    this.setupEventListeners();
  }

  setupEventListeners() {
    // Login form
    const loginForm = document.getElementById("loginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.login();
      });
    }

    // Signup form
    const signupForm = document.getElementById("signupForm");
    if (signupForm) {
      signupForm.addEventListener("submit", (e) => {
        e.preventDefault();
        this.signup();
      });
    }

    // Logout button
    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        this.logout();
      });
    }
  }

  signup() {
    const name = document.getElementById("name")?.value;
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;
    const confirmPassword = document.getElementById("confirmPassword")?.value;

    // Validation
    if (!name || !email || !password) {
      this.showMessage("Please fill all fields", "error");
      return;
    }

    if (password !== confirmPassword) {
      this.showMessage("Passwords do not match", "error");
      return;
    }

    if (password.length < 6) {
      this.showMessage("Password must be at least 6 characters", "error");
      return;
    }

    // Check if user exists
    if (this.users.find((user) => user.email === email)) {
      this.showMessage("Email already registered", "error");
      return;
    }

    // Create new user
    const newUser = {
      id: Date.now(),
      name,
      email,
      password, // In real app, hash this!
    };

    this.users.push(newUser);
    localStorage.setItem("users", JSON.stringify(this.users));

    this.showMessage(
      "Account created successfully! Redirecting to login...",
      "success",
    );

    setTimeout(() => {
      window.location.href = "login.html";
    }, 2000);
  }

  login() {
    const email = document.getElementById("email")?.value;
    const password = document.getElementById("password")?.value;

    if (!email || !password) {
      this.showMessage("Please fill all fields", "error");
      return;
    }

    const user = this.users.find(
      (u) => u.email === email && u.password === password,
    );

    if (user) {
      this.currentUser = user;
      localStorage.setItem("currentUser", JSON.stringify(user));
      this.showMessage("Login successful! Redirecting...", "success");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    } else {
      this.showMessage("Invalid email or password", "error");
    }
  }

  logout() {
    this.currentUser = null;
    localStorage.removeItem("currentUser");
    this.showMessage("Logged out successfully", "success");

    setTimeout(() => {
      window.location.href = "login.html";
    }, 1500);
  }

  updateUI() {
    const userNameDisplay = document.getElementById("userNameDisplay");
    const logoutBtn = document.getElementById("logoutBtn");
    const loginLink = document.getElementById("loginLink");

    if (this.currentUser) {
      if (userNameDisplay) {
        userNameDisplay.textContent = `Hello, ${this.currentUser.name}`;
      }
      if (logoutBtn) {
        logoutBtn.style.display = "block";
      }
      if (loginLink) {
        loginLink.style.display = "none";
      }
    } else {
      if (userNameDisplay) {
        userNameDisplay.textContent = "";
      }
      if (logoutBtn) {
        logoutBtn.style.display = "none";
      }
      if (loginLink) {
        loginLink.style.display = "inline-block";
      }
    }
  }

  isAuthenticated() {
    return this.currentUser !== null;
  }

  showMessage(message, type) {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  }

  getCurrentUser() {
    return this.currentUser;
  }
}

// Initialize auth
const auth = new Auth();
