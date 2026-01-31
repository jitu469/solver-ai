function solve() {
  let q = document.getElementById("question").value.toLowerCase();
  let out = "";

  // SPEED
  if (q.includes("speed")) {
    let d = extract(q, "distance");
    let t = extract(q, "time");
    if (d && t) {
      out += "Formula: Speed = Distance / Time\n";
      out += "Given:\n";
      out += "Distance = " + d + "\n";
      out += "Time = " + t + "\n";
      out += "Calculation:\n";
      out += "Speed = " + d + " / " + t + " = " + (d/t) + "\n";
      out += "✅ Final Answer: " + (d/t) + " m/s";
    }
  }

  // FORCE
  else if (q.includes("force")) {
    let m = extract(q, "mass");
    let a = extract(q, "acceleration");
    if (m && a) {
      out += "Formula: Force = Mass × Acceleration\n";
      out += "F = m × a\n";
      out += "F = " + m + " × " + a + " = " + (m*a) + "\n";
      out += "✅ Final Answer: " + (m*a) + " N";
    }
  }

  // KINETIC ENERGY
  else if (q.includes("kinetic")) {
    let m = extract(q, "mass");
    let v = extract(q, "velocity");
    if (m && v) {
      out += "Formula: KE = ½mv²\n";
      out += "KE = 0.5 × " + m + " × " + v + "²\n";
      out += "KE = " + (0.5*m*v*v) + " J\n";
      out += "✅ Final Answer: " + (0.5*m*v*v) + " Joules";
    }
  }

  // MATH EXPRESSIONS
  else {
    try {
      out += "Math Expression Detected\n";
      out += "Expression: " + q + "\n";
      out += "Result = " + eval(q);
    } catch {
      out = "❌ Cannot understand the problem yet.";
    }
  }

  document.getElementById("result").innerText = out;
}

// Extract numbers
function extract(text, key) {
  let r = new RegExp(key + "\\s*=\\s*(\\d+)", "i");
  let m = text.match(r);
  return m ? Number(m[1]) : null;
}
