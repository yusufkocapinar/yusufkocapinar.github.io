/* eslint-disable no-console */
import readline from "node:readline";
import crypto from "node:crypto";
import { hashPassword } from "../lib/auth/password";

function ask(question: string, hidden = false): Promise<string> {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
    if (hidden) {
      // Best-effort masking; not perfect on every terminal, but avoids
      // printing the password back in plain text in the common case.
      const stdin = process.stdin;
      let value = "";
      process.stdout.write(question);
      stdin.setRawMode?.(true);
      stdin.resume();
      stdin.setEncoding("utf8");
      const onData = (char: string) => {
        if (char === "\n" || char === "\r" || char === "\u0004") {
          stdin.setRawMode?.(false);
          stdin.pause();
          stdin.removeListener("data", onData);
          process.stdout.write("\n");
          rl.close();
          resolve(value);
        } else if (char === "\u0003") {
          process.exit(1);
        } else if (char === "\u007f") {
          value = value.slice(0, -1);
        } else {
          value += char;
        }
      };
      stdin.on("data", onData);
    } else {
      rl.question(question, (answer) => {
        rl.close();
        resolve(answer);
      });
    }
  });
}

async function main() {
  console.log("\nYusuf Kocapınar — Arşiv | Admin kurulum betiği\n");

  const username = (await ask("Kullanıcı adı (varsayılan: yusuf): ")) || "yusuf";
  const password = await ask("Parola: ", true);

  if (!password || password.length < 8) {
    console.error("\nParola en az 8 karakter olmalı. Lütfen tekrar deneyin.");
    process.exit(1);
  }

  const passwordHash = hashPassword(password);
  const sessionSecret = crypto.randomBytes(32).toString("hex");

  console.log("\nAşağıdaki satırları .env.local dosyanıza ekleyin:\n");
  console.log(`ADMIN_USERNAME=${username}`);
  console.log(`ADMIN_PASSWORD_HASH=${passwordHash}`);
  console.log(`ADMIN_SESSION_SECRET=${sessionSecret}`);
  console.log("\nHazır olduğunda 'npm run dev' ile sunucuyu başlatıp /admin adresinden giriş yapabilirsin.\n");
}

main();
