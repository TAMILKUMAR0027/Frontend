// API Configuration
const API_BASE = '/api'; // Using relative path for deployment

// State
const state = {
  currentUser: JSON.parse(localStorage.getItem('user')) || null,
  currentView: 'home',
  bookingDetails: { movie: null, theatre: null, showtime: null, ticketCount: 2, selectedSeats: [], amount: 0 },
  movies: [],
  theatres: []
};

const app = {
  async init() {
    await this.fetchMovies();
    await this.fetchTheatres();
    this.navigate(state.currentUser ? 'home' : 'login');
  },

  async fetchMovies() {
    try {
      const resp = await fetch(`${API_BASE}/movies`);
      state.movies = await resp.json();
    } catch (err) {
      console.error("Failed to fetch movies", err);
    }
  },

  async fetchTheatres() {
    try {
      const resp = await fetch(`${API_BASE}/theatres`);
      state.theatres = await resp.json();
    } catch (err) {
      console.error("Failed to fetch theatres", err);
    }
  },

  navigate(viewId) {
    if (viewId === 'home' && state.currentUser) {
      const role = state.currentUser.role.toUpperCase();
      if (role === 'SUPER ADMIN') viewId = 'superadmin';
      else if (role === 'THEATRE ADMIN') viewId = 'theatreadmin';
    }

    document.querySelectorAll('.view').forEach(el => el.classList.add('hidden'));
    
    const target = document.getElementById(`view-${viewId}`);
    if(target) target.classList.remove('hidden');
    
    state.currentView = viewId;
    this.updateNav();

    if (viewId === 'home') this.renderMovies(state.movies);
    if (viewId === 'checkout') this.renderCheckout();
    if (viewId === 'bookings') this.renderBookings();
    if (viewId === 'profile') this.renderProfile();
    if (viewId === 'superadmin') this.renderSaAssignments();
    if (viewId === 'theatreadmin') {
      const t = state.theatres.find(x => x.id === state.currentUser.theatreId);
      document.getElementById('theatre-admin-subtitle').innerText = `Managing: ${t ? t.name : 'Unknown'}`;
      this.renderTaMovies();
      // this.renderTaOfficers(); // Not implemented in backend yet but can be added
    }
  },

  updateNav() {
    const actions = document.getElementById('nav-actions');
    const search = document.getElementById('search-container');
    
    search.style.display = (state.currentView === 'home') ? 'block' : 'none';

    if (state.currentUser) {
      const role = state.currentUser.role.toUpperCase();
      if(role === 'CUSTOMER') {
        actions.innerHTML = `
          <button onclick="app.navigate('bookings')" style="margin-right: 1rem; color: var(--accent-cyan)">My Bookings</button>
          <button onclick="app.navigate('profile')" style="margin-right: 1rem;">Profile</button>
          <button class="btn-primary" onclick="app.logout()">Logout</button>
        `;
      } else {
        actions.innerHTML = `
          <button onclick="app.navigate('profile')" style="margin-right: 1rem;">Profile</button>
          <button class="btn-primary" onclick="app.logout()">Logout</button>
        `;
      }
    } else {
      actions.innerHTML = `<button onclick="app.navigate('login')">Sign In</button><button class="btn-primary" onclick="app.navigate('register')">Sign Up</button>`;
    }
  },

  switchTab(domain, tabId) {
    const view = document.getElementById(`view-${domain}admin`);
    view.querySelectorAll('.tab-btn').forEach(t => t.classList.remove('active'));
    view.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(tabId).classList.add('active');
  },

  // Auth & Profile
  async login() {
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
      const resp = await fetch(`${API_BASE}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      
      if (resp.ok) {
        state.currentUser = await resp.json();
        localStorage.setItem('user', JSON.stringify(state.currentUser));
        this.navigate('home');
      } else {
        alert("Invalid credentials");
      }
    } catch (err) {
      alert("Login failed. Is the server running?");
    }
  },

  async register() {
    const name = document.querySelector('#view-register input[placeholder="John Doe"]').value;
    const email = document.querySelector('#view-register input[placeholder="john@example.com"]').value;
    const password = document.querySelector('#view-register input[placeholder="••••••••"]').value;
    const phone = "0000000000"; // Placeholder as UI doesn't have it

    try {
      const resp = await fetch(`${API_BASE}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, phone })
      });
      
      if (resp.ok) {
        alert("Registration successful! Please login.");
        this.navigate('login');
      } else {
        const msg = await resp.text();
        alert(msg);
      }
    } catch (err) {
      alert("Registration failed.");
    }
  },

  logout() {
    state.currentUser = null;
    localStorage.removeItem('user');
    this.navigate('login');
  },

  renderProfile() {
    document.getElementById('prof-email').value = state.currentUser.email;
    document.getElementById('prof-name').value = state.currentUser.name || '';
    document.getElementById('prof-role').value = state.currentUser.role;
  },

  async updateProfile() {
    const newName = document.getElementById('prof-name').value;
    const newEmail = document.getElementById('prof-email').value;
    
    // This would need a profile update API
    alert("Profile update feature coming soon to backend!");
  },

  // Movie Browsing
  searchMovies(query) {
    if(!query) return this.renderMovies(state.movies);
    const q = query.toLowerCase();
    this.renderMovies(state.movies.filter(m => m.title.toLowerCase().includes(q) || m.genre.toLowerCase().includes(q)));
  },

  renderMovies(moviesList) {
    const container = document.getElementById('movie-grid-container');
    const noneFound = document.getElementById('no-search-results');
    
    if(!moviesList || moviesList.length === 0) { container.style.display = 'none'; noneFound.style.display = 'block'; return; }
    container.style.display = 'grid'; noneFound.style.display = 'none';

    container.innerHTML = moviesList.map(m => `
      <div class="movie-card"><div class="movie-poster"><img src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=600&q=80"></div>
      <div class="movie-info"><h3>${m.title}</h3>
      <div class="tags"><span class="tag">${m.genre}</span><span class="tag">${m.language}</span></div>
      <button class="book-btn" onclick="app.selectMovie('${m.id}')">Book Tickets</button></div></div>
    `).join('');
  },

  selectMovie(movieId) {
    if(!state.currentUser) return alert("Please login to book tickets") || this.navigate('login');
    const movie = state.movies.find(m => m.id === movieId);
    state.bookingDetails.movie = movie;
    document.getElementById('selected-movie-title').innerText = movie.title;
    
    // Find theatres playing this movie
    const playingTheatres = state.theatres.filter(t => t.id === movie.theatreId);
    const container = document.getElementById('theatre-list-container');
    
    if(playingTheatres.length === 0) container.innerHTML = `<p>No theatres currently playing this movie.</p>`;
    else {
      container.innerHTML = playingTheatres.map(t => `
        <div class="theatre-card"><h3 style="font-size: 1.2rem;">${t.name} <span style="color:var(--text-muted); font-size:0.9rem;">${t.city}</span></h3>
        <div class="showtimes">
          <button class="showtime-btn" onclick="app.selectShowtime(${t.id}, '10:00 AM')">10:00 AM</button>
          <button class="showtime-btn" onclick="app.selectShowtime(${t.id}, '02:30 PM')">02:30 PM</button>
          <button class="showtime-btn" onclick="app.selectShowtime(${t.id}, '06:45 PM')">06:45 PM</button>
        </div></div>
      `).join('');
    }
    this.navigate('theatres');
  },

  selectShowtime(tId, time) {
    state.bookingDetails.theatre = state.theatres.find(t => t.id === tId);
    state.bookingDetails.showtime = time;
    document.getElementById('seat-theatre-title').innerText = state.bookingDetails.theatre.name;
    document.getElementById('seat-details-subtitle').innerText = `${state.bookingDetails.movie.title} • ${time}`;
    state.bookingDetails.selectedSeats = [];
    document.getElementById('ticket-count-prompt').style.display = 'block';
    document.getElementById('seat-layout-container').style.display = 'none';
    this.navigate('seats');
  },

  updateTicketCount(change) {
    state.bookingDetails.ticketCount = Math.max(1, Math.min(10, state.bookingDetails.ticketCount + change));
    document.getElementById('ticket-count-display').innerText = state.bookingDetails.ticketCount;
  },

  confirmTicketCount() {
    document.getElementById('ticket-count-prompt').style.display = 'none';
    document.getElementById('seat-layout-container').style.display = 'block';
    this.renderSeats(); this.updateTotal();
  },

  renderSeats() {
    const grid = document.getElementById('seat-grid');
    const rows = ['A','B','C','D','E','F','G'];
    let html = '';
    
    rows.forEach((r, rIdx) => {
      html += `<div class="seat-row"><div class="seat-row-label">${r}</div>`;
      for(let i=1; i<=12; i++) {
        if(i===5||i===9) html+=`<div style="width: 20px;"></div>`;
        html += `<div class="seat available" id="seat-${r}${i}" onclick="app.toggleSeat('${r}', ${i})">${i}</div>`;
      }
      html += `</div>`;
    });
    grid.innerHTML = html;
  },

  toggleSeat(row, num) {
    const seatId = `${row}${num}`;
    const el = document.getElementById(`seat-${seatId}`);
    if(el.classList.contains('booked')) return;
    
    if(el.classList.contains('selected')) {
      el.classList.remove('selected');
      state.bookingDetails.selectedSeats = state.bookingDetails.selectedSeats.filter(s => s !== seatId);
    } else {
      if(state.bookingDetails.selectedSeats.length >= state.bookingDetails.ticketCount) return alert(`You can only select ${state.bookingDetails.ticketCount} seats.`);
      el.classList.add('selected');
      state.bookingDetails.selectedSeats.push(seatId);
    }
    this.updateTotal();
  },

  updateTotal() {
    let total = 0; state.bookingDetails.selectedSeats.forEach(s => { total += ['A','B'].includes(s[0]) ? 250 : 150; });
    state.bookingDetails.amount = total;
    document.getElementById('total-amount-display').innerText = `₹${total}`;
    document.getElementById('btn-proceed-checkout').disabled = (state.bookingDetails.selectedSeats.length !== state.bookingDetails.ticketCount);
  },

  renderCheckout() {
    document.getElementById('booking-summary').innerHTML = `
      <h3 style="margin-bottom: 1rem; border-bottom: 1px solid var(--border-color); padding-bottom: 0.5rem;">Booking Summary</h3>
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><span style="color: var(--text-muted)">Movie</span><span><strong>${state.bookingDetails.movie.title}</strong></span></div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><span style="color: var(--text-muted)">Theatre</span><span>${state.bookingDetails.theatre.name} - ${state.bookingDetails.showtime}</span></div>
      <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;"><span style="color: var(--text-muted)">Seats</span><span>${state.bookingDetails.selectedSeats.join(', ')}</span></div>
      <div style="display: flex; justify-content: space-between; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);"><span style="color: var(--text-muted)">Total Payable</span><span style="color: var(--accent-cyan); font-weight: bold; font-size: 1.2rem;">₹${state.bookingDetails.amount}</span></div>
    `;
  },

  async processPayment() {
    const btn = document.getElementById('btn-pay');
    btn.innerHTML = 'Processing...'; btn.disabled = true;
    
    const bookingData = {
      userId: state.currentUser.userId,
      movieId: state.bookingDetails.movie.id,
      theatreId: state.bookingDetails.theatre.id,
      showtime: state.bookingDetails.showtime,
      seatLabels: state.bookingDetails.selectedSeats,
      totalAmount: state.bookingDetails.amount
    };

    try {
      const resp = await fetch(`${API_BASE}/bookings`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData)
      });
      
      if (resp.ok) {
        const booking = await resp.json();
        alert(`Booking Successful!\nBooking ID: ${booking.bookingId}`);
        this.navigate('bookings');
      } else {
        alert("Booking failed.");
      }
    } catch (err) {
      alert("Payment processing error.");
    } finally {
      btn.innerHTML = 'Pay Now'; btn.disabled = false;
    }
  },

  async renderBookings() {
    const list = document.getElementById('my-bookings-list');
    try {
      const resp = await fetch(`${API_BASE}/bookings/user/${state.currentUser.userId}`);
      const myBookings = await resp.json();
      
      if(myBookings.length === 0) return list.innerHTML = `<p style="color: var(--text-muted);">You have no bookings yet.</p>`;

      list.innerHTML = myBookings.map(b => {
        const movie = state.movies.find(m => m.id === b.movieId);
        const theatre = state.theatres.find(t => t.id === b.theatreId);
        return `<div class="admin-card" style="display: flex; justify-content: space-between; align-items:flex-end;">
          <div><h3>${movie ? movie.title : 'Movie'}</h3><p style="color: var(--text-muted); font-size: 0.9rem;">Booking ID: ${b.bookingId}</p>
          <div style="margin-top: 0.5rem; display:grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-size: 0.9rem;"><span>📍 ${theatre ? theatre.name : 'Theatre'}</span><span>🕒 ${b.showtime}</span><span>💺 Seats: ${b.seatLabels.join(', ')}</span><span>💰 Total: ₹${b.totalAmount}</span></div></div>
          <button class="btn-danger" onclick="app.cancelBooking('${b.bookingId}')">Cancel Ticket</button></div>`;
      }).reverse().join('');
    } catch (err) {
      list.innerHTML = `<p>Error loading bookings.</p>`;
    }
  },

  async cancelBooking(id) {
    if(confirm('Are you sure you want to cancel this booking?')) {
      try {
        await fetch(`${API_BASE}/bookings/cancel/${id}`, { method: 'PUT' });
        this.renderBookings();
      } catch (err) {
        alert("Cancel failed.");
      }
    }
  },

  // SUPER ADMIN features
  renderSaAssignments() {
    const tbody = document.getElementById('theatre-assignments-tbody');
    tbody.innerHTML = state.theatres.map(t => {
      return `<tr><td>${t.id}</td><td>${t.name}</td><td>${t.city}</td><td style="color: var(--text-muted)">${t.adminId || 'Unassigned'}</td><td>
          <div style="display:flex; gap:0.5rem"><button class="btn-danger" onclick="app.removeTheatre(${t.id})">Remove Theatre</button></div>
        </td></tr>`;
    }).join('');
  },

  async createTheatre() {
    const name = document.getElementById('create-t-name').value;
    const city = document.getElementById('create-t-city').value;
    
    try {
      await fetch(`${API_BASE}/theatres`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, city })
      });
      alert(`Theatre ${name} created!`);
      await this.fetchTheatres();
      this.renderSaAssignments();
      this.switchTab('super', 'sa-manage');
    } catch (err) {
      alert("Failed to create theatre.");
    }
  },

  async removeTheatre(id) {
    if(confirm('Are you sure you want to delete this theatre?')) {
      try {
        await fetch(`${API_BASE}/theatres/${id}`, { method: 'DELETE' });
        await this.fetchTheatres();
        this.renderSaAssignments();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  },

  // THEATRE ADMIN features
  async renderTaMovies() {
    const tId = state.currentUser.theatreId;
    try {
      const resp = await fetch(`${API_BASE}/movies/theatre/${tId}`);
      const myMovies = await resp.json();
      const tbody = document.getElementById('ta-movies-tbody');
      
      tbody.innerHTML = myMovies.map(m => {
        return `<tr><td>${m.title}</td><td>${m.genre}</td><td>${m.language}</td><td>10:00 AM, 02:30 PM</td>
          <td><div style="display:flex; gap:0.5rem">
            <button class="btn-danger" onclick="app.deleteMovie('${m.id}')">Delete</button>
          </div></td></tr>`;
      }).join('');

      const statsContainer = document.getElementById('ta-stats');
      statsContainer.innerHTML = `<div class="stat-card"><h3>${myMovies.length}</h3><p>Active Movies</p></div><div class="stat-card"><h3 style="color: var(--accent-cyan)">Live</h3><p>Revenue Tracking</p></div>`;
    } catch (err) {
      console.error(err);
    }
  },

  async saveMovie() {
    const title = document.getElementById('add-title').value;
    const language = document.getElementById('add-lang').value;
    const genre = document.getElementById('add-genre').value;
    const theatreId = state.currentUser.theatreId;
    const id = "M" + Date.now();

    try {
      await fetch(`${API_BASE}/movies`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, title, genre, language, theatreId, duration: 150, releaseDate: '2024-01-01' })
      });
      document.getElementById('add-movie-modal').classList.remove('active');
      await this.fetchMovies();
      this.renderTaMovies();
    } catch (err) {
      alert("Save failed.");
    }
  },

  async deleteMovie(id) {
    if(confirm('Are you sure you want to delete this movie?')) {
      try {
        await fetch(`${API_BASE}/movies/${id}`, { method: 'DELETE' });
        await this.fetchMovies();
        this.renderTaMovies();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  }
};

app.init();
