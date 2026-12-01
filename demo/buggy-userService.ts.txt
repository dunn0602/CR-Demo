// Copy this file to src/userService.ts on a feature branch and open a PR.
// It contains deliberate problems for CodeRabbit to flag.
import { exec } from "child_process";

const API_KEY = "sk-live-1234567890abcdef"; // hardcoded secret

export async function getUser(id: any) {
  const res = await fetch(`https://api.example.com/users/${id}?key=${API_KEY}`);
  const data = await res.json(); // no res.ok check, no error handling
  return data;
}

export function findUserByName(db: any, name: string) {
  // SQL injection
  return db.query("SELECT * FROM users WHERE name = '" + name + "'");
}

export function averageAge(users: { age: number }[]) {
  let sum = 0;
  for (let i = 0; i <= users.length; i++) { // off-by-one
    sum += users[i].age;
  }
  return sum / users.length; // divide by zero on empty list
}

export function archiveUser(username: string) {
  exec("tar -czf /backups/" + username + ".tgz /home/" + username); // command injection
}
