function calculateNetSalary(basicSalary, benefits) {
    const grossSalary = basicSalary + benefits;

    // NHIF deduction based on bands
    let nhifDeduction = 0;
    if (grossSalary <= 5999) nhifDeduction = 150;
    else if (grossSalary <= 7999) nhifDeduction = 300;
    else if (grossSalary <= 11999) nhifDeduction = 400;
    else if (grossSalary <= 14999) nhifDeduction = 500;
    else if (grossSalary <= 19999) nhifDeduction = 600;
    else if (grossSalary <= 24999) nhifDeduction = 750;
    else if (grossSalary <= 29999) nhifDeduction = 850;
    else nhifDeduction = 1000;

    // NSSF - 6% of gross, capped at 1080 (Tier I and II simplified)
    let nssfDeduction = grossSalary * 0.06;
    if (nssfDeduction > 1080) nssfDeduction = 1080;

    // PAYE (KRA rates simplified for 2024)
    let payee = 0;
    if (grossSalary <= 24000) payee = grossSalary * 0.1;
    else if (grossSalary <= 32333) payee = (24000 * 0.1) + ((grossSalary - 24000) * 0.25);
    else payee = (24000 * 0.1) + (8333 * 0.25) + ((grossSalary - 32333) * 0.3);

    const netSalary = grossSalary - (payee + nhifDeduction + nssfDeduction);

    console.log(`Gross Salary: ${grossSalary}`);
    console.log(`NHIF: ${nhifDeduction}`);
    console.log(`NSSF: ${nssfDeduction}`);
    console.log(`PAYE: ${payee}`);
    console.log(`Net Salary: ${netSalary}`);
}

// Example usage:
calculateNetSalary(30000, 5000);
