// Grandma's text: doctor's advice, faithfully followed, recipient unclear.
// She has sent this to eleven contacts. Two of them had birthdays.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class GrandmaText {
  private readonly doctorAdvice = "The doctor said write things down so I don't forget.";
  private readonly signOff = "Anyway — happy birthday, whoever this is.";

  render(): string {
    const text = `${this.doctorAdvice} ${this.signOff}`;
    if (text.length > 120) throw new Error(`text too long: ${text.length}`);
    return text;
  }
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(destination, { recursive: true });
writeFileSync(join(destination, "entry.txt"), new GrandmaText().render() + "\n", "utf8");
