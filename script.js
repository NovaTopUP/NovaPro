const app = document.getElementById('app');
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

const games = [
  { name: 'Mobile Legends', logo: 'images/MLBB-2025-tiles-178x178.jpg' },
  { name: 'Free Fire', logo: 'images/free_fire_new_tile.png' },
  { name: 'PUBG Mobile', logo: 'images/pubgm_tile_aug2024.jpg' },
  { name: 'Genshin Impact', logo: 'images/genshinimpact_tile.jpg' },
  { name: 'Honor of Kings', logo: 'images/Honor-of-Kings-Tile.png' },
  { name: 'Wild Rift', logo: 'images/Wildrift_APPICON_iOS_1024px.png' },
  { name: 'COD Mobile', logo: 'images/codmobile_tile.jpg' },
  { name: 'Valorant', logo: 'images/valorant_tile.jpg' }
];

function renderHome() {
  app.innerHTML = `
    <h2 class="text-xl md:text-2xl font-poppins font-semibold mb-4">Select Your Game</h2>
    <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
      ${games.map(g => `
        <div onclick="renderRecharge('${g.name}','${g.logo}')" class="card cursor-pointer bg-white rounded-2xl shadow p-3 flex flex-col items-center fade-in">
          <img src="${g.logo}" onerror="this.src='images/novatopup-logo.svg'" alt="${g.name}" class="h-20 w-20 object-cover rounded-xl mb-2">
          <span class="text-sm font-medium text-gray-700 text-center">${g.name}</span>
        </div>
      `).join('')}
    </div>
  `;
}

function renderRecharge(game, logo) {
  app.innerHTML = `
    <h2 class="text-xl font-poppins font-semibold mb-4">${game} Recharge</h2>
    <div class="bg-white rounded-2xl shadow p-6 space-y-4">
      <input id="playerId" placeholder="Player ID" class="w-full border rounded p-3" />
      <input id="serverId" placeholder="Server ID" class="w-full border rounded p-3" />
      <button onclick="verifyAccount('${game}','${logo}')" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">Verify Account</button>
    </div>
  `;
}

function verifyAccount(game, logo) {
  app.innerHTML = `
    <div class="bg-green-100 border border-green-300 text-green-800 p-4 rounded-lg mb-4">✅ Account verified successfully.</div>
    <div class="bg-white rounded-2xl shadow p-6 space-y-4">
      <h3 class="font-semibold mb-2">Select Package</h3>
      <select id="package" class="w-full border rounded p-3">
        <option value="60|1.29">60 Diamonds - S$1.29</option>
        <option value="100|1.79">100 Diamonds - S$1.79</option>
        <option value="250|3.49">250 Diamonds - S$3.49</option>
        <option value="500|5.99">500 Diamonds - S$5.99</option>
        <option value="1000|10.99">1000 Diamonds - S$10.99</option>
        <option value="2000|20.99">2000 Diamonds - S$20.99</option>
        <option value="4100|40.99">4100 Diamonds - S$40.99</option>
      </select>
      <button onclick="renderPayment('${game}','${logo}')" class="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg">Continue to Payment</button>
    </div>
  `;
}

function renderPayment(game, logo) {
  const pkg = document.getElementById('package').value.split('|');
  app.innerHTML = `
    <h2 class="text-xl font-poppins font-semibold mb-4">Payment</h2>
    <div class="bg-white rounded-2xl shadow p-6 space-y-4">
      <input placeholder="Card Number" class="w-full border rounded p-3" />
      <input placeholder="Expiry Date (MM/YY)" class="w-full border rounded p-3" />
      <input placeholder="CVV" class="w-full border rounded p-3" />
      <button onclick="processPayment('${game}','${logo}','${pkg[0]}','${pkg[1]}')" class="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg">Pay Now</button>
    </div>
  `;
}

function processPayment(game, logo, diamonds, price) {
  app.innerHTML = `
    <div class="flex flex-col items-center justify-center h-96">
      <div class="spinner"></div>
      <p class="mt-4 text-gray-600">Processing your payment...</p>
    </div>
  `;
  setTimeout(() => renderSuccess(game, logo, diamonds, price), 3000);
}

function renderSuccess(game, logo, diamonds, price) {
  const txId = 'TXN' + Math.floor(Math.random()*1000000);
  const date = new Date().toLocaleString();
  app.innerHTML = `
    <div class="bg-white rounded-2xl shadow p-6 max-w-md mx-auto text-center space-y-4">
      <div class="text-green-600 text-5xl">✅</div>
      <h2 class="text-xl font-poppins font-semibold">Payment Successful</h2>
      <div class="border-t pt-4 text-left space-y-2">
        <p><strong>Transaction ID:</strong> ${txId}</p>
        <p><strong>Date:</strong> ${date}</p>
        <div class="flex items-center space-x-2">
          <img src="${logo}" class="h-8 w-8 rounded" alt="${game}">
          <p><strong>Game:</strong> ${game}</p>
        </div>
        <p><strong>Diamonds:</strong> ${diamonds}</p>
        <p><strong>Amount:</strong> S$${price}</p>
        <p><strong>Payment Method:</strong> Debit/Credit Card</p>
      </div>
      <p class="text-gray-600 text-sm">Your purchase has been processed successfully. Delivery will occur within 7 days.</p>
      <button onclick="renderHome()" class="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">Back to Home</button>
    </div>
  `;
}

renderHome();
