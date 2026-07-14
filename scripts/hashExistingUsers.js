const fs = require('fs');
const path = require('path');
const bcrypt = require('bcryptjs');

const usersPath = path.join(__dirname, '../data/users.json');

async function hashExistingUsers() {
  const users = JSON.parse(fs.readFileSync(usersPath, 'utf-8'));

  const updatedUsers = await Promise.all(
    users.map(async user => {
      if (user.password && !user.passwordHash) {
        const passwordHash = await bcrypt.hash(user.password, 10);

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          passwordHash,
          role: user.role
        };
      }

      return user;
    })
  );

  fs.writeFileSync(usersPath, JSON.stringify(updatedUsers, null, 2), 'utf-8');
  console.log('Alle bestehenden Passwörter wurden gehasht.');
}

hashExistingUsers().catch(error => {
  console.error('Fehler beim Hashen:', error);
});