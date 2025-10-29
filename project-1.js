// Sélection des conteneurs
const loginContainer = document.getElementById('login-container');
const registerContainer = document.getElementById('register-container');
const forgotContainer = document.getElementById('forgot-container');

// Liens entre les pages
document.getElementById('show-register').onclick = () => {
  loginContainer.style.display = 'none';
  registerContainer.style.display = 'block';
};

document.getElementById('show-login').onclick = () => {
  registerContainer.style.display = 'none';
  loginContainer.style.display = 'block';
};

document.getElementById('forgot-link').onclick = () => {
  loginContainer.style.display = 'none';
  forgotContainer.style.display = 'block';
};

document.getElementById('back-login').onclick = () => {
  forgotContainer.style.display = 'none';
  loginContainer.style.display = 'block';
};

// Fonction utilitaire : récupérer les utilisateurs
function getUsers() {
  return JSON.parse(localStorage.getItem('users') || '{}');
}

// Fonction utilitaire : sauvegarder
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users));
}

// INSCRIPTION
document.getElementById('register-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('register-username').value.trim();
  const email = document.getElementById('register-email').value.trim();
  const password = document.getElementById('register-password').value;
  const confirm = document.getElementById('register-confirm').value;

  const users = getUsers();

  if (password !== confirm) {
    alert('Les mots de passe ne correspondent pas.');
    return;
  }

  if (users[username]) {
    alert('Ce nom d’utilisateur existe déjà.');
    return;
  }

  users[username] = { email, password };
  saveUsers(users);

  alert('Compte créé avec succès ! Vous pouvez vous connecter.');
  registerContainer.style.display = 'none';
  loginContainer.style.display = 'block';
});

// CONNEXION
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;

  const users = getUsers();

  if (users[username] && users[username].password === password) {
    alert('Connexion réussie ! Bienvenue ' + username + ' 👋');
  } else {
    alert('Nom d’utilisateur ou mot de passe incorrect.');
  }
});

// MOT DE PASSE OUBLIÉ
document.getElementById('forgot-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('forgot-username').value.trim();
  const newPassword = document.getElementById('forgot-new-password').value;

  const users = getUsers();

  if (!users[username]) {
    alert("Ce compte n'existe pas.");
    return;
  }

  users[username].password = newPassword;
  saveUsers(users);

  alert('Mot de passe mis à jour avec succès !');
  forgotContainer.style.display = 'none';
  loginContainer.style.display = 'block';
});
