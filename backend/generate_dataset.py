import pandas as pd
import numpy as np

np.random.seed(42)

rows = 5000

data = {
    "Age": np.random.randint(21, 65, rows),

    "Income": np.random.randint(20000, 150000, rows),

    "Debt": np.random.randint(0, 80000, rows),

    "Savings": np.random.randint(1000, 100000, rows),

    "LoanAmount": np.random.randint(5000, 100000, rows),

    "CreditCards": np.random.randint(1, 8, rows),

    "MissedPayments": np.random.randint(0, 10, rows),

    "YearsEmployed": np.random.randint(0, 40, rows)
}

df = pd.DataFrame(data)

score = (
    df["Income"] * 0.00005
    + df["Savings"] * 0.00003
    - df["Debt"] * 0.00005
    - df["LoanAmount"] * 0.00003
    - df["MissedPayments"] * 1.5
)

df["Creditworthy"] = np.where(score > 0, 1, 0)

df.to_csv("../dataset/credit_data.csv", index=False)

print("Dataset Created Successfully")
print(df.head())