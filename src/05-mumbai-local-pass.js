/**
 * 🚂 Mumbai Local Train Pass Generator
 *
 * Aaj se tu Mumbai local ka digital pass system bana raha hai! Passenger
 * ka data milega aur tujhe ek formatted pass string generate karni hai.
 * Pass mein sab details honi chahiye ek specific format mein.
 *
 * Rules:
 *   - passenger object mein required fields: name, from, to, classType
 *   - classType must be "first" ya "second" (case-insensitive check)
 *   - Pass ID generate karo:
 *     classType ka first char uppercase + from ke pehle 3 letters uppercase
 *     + to ke pehle 3 letters uppercase
 *     Example: "first", "dadar", "andheri" => "F" + "DAD" + "AND" = "FDADAND"
 *   - Output format using template literal:
 *     Line 1: "MUMBAI LOCAL PASS"
 *     Line 2: "---"
 *     Line 3: "Name: <NAME IN UPPERCASE>"
 *     Line 4: "From: <From in Title Case>"
 *     Line 5: "To: <To in Title Case>"
 *     Line 6: "Class: <FIRST or SECOND>"
 *     Line 7: "Pass ID: <PASSID>"
 *   - Title Case = first letter uppercase, rest lowercase
 *   - Lines are separated by \n (newline)
 *   - Hint: Use template literals, slice(), toUpperCase(), toLowerCase(),
 *     charAt(), typeof
 *
 * Validation:
 *   - Agar passenger object nahi hai ya null hai, return "INVALID PASS"
 *   - Agar koi required field (name, from, to, classType) missing hai
 *     ya empty string hai, return "INVALID PASS"
 *   - Agar classType "first" ya "second" nahi hai, return "INVALID PASS"
 *
 * @param {{ name: string, from: string, to: string, classType: string }} passenger
 * @returns {string} Formatted pass or "INVALID PASS"
 *
 * @example
 *   generateLocalPass({ name: "rahul sharma", from: "dadar", to: "andheri", classType: "first" })
 *   // => "MUMBAI LOCAL PASS\n---\nName: RAHUL SHARMA\nFrom: Dadar\nTo: Andheri\nClass: FIRST\nPass ID: FDADAND"
 *
 *   generateLocalPass(null)
 *   // => "INVALID PASS"
 */

/**
 * Mumbai Local Train Pass Generator
 */
export function generateLocalPass(passenger) {
  // 1. Basic Validation: Check if object exists and isn't null
  if (!passenger || typeof passenger !== "object") {
    return "INVALID PASS";
  }

  const { name, from, to, classType } = passenger;

  // 2. Field Validation: Check for missing or empty strings
  if (!name || !from || !to || !classType) {
    return "INVALID PASS";
  }

  // 3. Class Validation (case-insensitive)
  const normalizedClass = classType.toLowerCase();
  if (normalizedClass !== "first" && normalizedClass !== "second") {
    return "INVALID PASS";
  }

  // 4. Helper for Title Case (e.g., "dadar" -> "Dadar")
  const toTitleCase = (str) =>
    str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

  // 5. Generate Pass ID (First char of class + First 3 of 'from' + First 3 of 'to')
  const passID =
    normalizedClass.charAt(0).toUpperCase() +
    from.slice(0, 3).toUpperCase() +
    to.slice(0, 3).toUpperCase();

  // 6. Return Formatted String using Template Literals
  return `MUMBAI LOCAL PASS
---
Name: ${name.toUpperCase()}
From: ${toTitleCase(from)}
To: ${toTitleCase(to)}
Class: ${normalizedClass.toUpperCase()}
Pass ID: ${passID}`;
}
