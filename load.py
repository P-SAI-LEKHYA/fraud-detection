import pandas as pd
import numpy as np
from sklearn.preprocessing import LabelEncoder
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score, confusion_matrix, classification_report

# 1️⃣ Load dataset
df = pd.read_csv("/Users/psailekhya/Documents/fraud/upi_transactions_simulated.csv")

# 2️⃣ Convert timestamp to datetime and drop
df['timestamp'] = pd.to_datetime(df['timestamp'])
df = df.drop("timestamp", axis=1)

# 3️⃣ Encode categorical columns
le_device = LabelEncoder()
le_location = LabelEncoder()
le_payee = LabelEncoder()

df['device_id'] = le_device.fit_transform(df['device_id'])
df['location'] = le_location.fit_transform(df['location'])
df['payee_type'] = le_payee.fit_transform(df['payee_type'])

# 4️⃣ Split features and label
X = df.drop("is_fraud", axis=1)
y = df["is_fraud"]

# 5️⃣ Split train/test
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.3, random_state=42)

# 6️⃣ Train Decision Tree
model = DecisionTreeClassifier()
model.fit(X_train, y_train)

# 7️⃣ Predict and evaluate
pred = model.predict(X_test)
print("Accuracy:", accuracy_score(y_test, pred))
print("\nConfusion Matrix:\n", confusion_matrix(y_test, pred))
print("\nClassification Report:\n", classification_report(y_test, pred))

# 8️⃣ Function to safely encode new transaction
def safe_transform(le, value):
    if value in le.classes_:
        return le.transform([value])[0]
    else:
        return -1  # unseen label

# 9️⃣ Example new transaction
new_txn = {
    "amount": 898.41,
    "device_id": "device_19",
    "location": "Kolkata",
    "payee_type": "person",
    "failed_attempts": 0,
    "rapid_transactions": 1,
    "small_test_txn": 0
}

# 10️⃣ Encode new transaction safely
new_txn['device_id'] = safe_transform(le_device, new_txn['device_id'])
new_txn['location'] = safe_transform(le_location, new_txn['location'])
new_txn['payee_type'] = safe_transform(le_payee, new_txn['payee_type'])

# 11️⃣ Convert to array and predict
new_X = np.array([list(new_txn.values())])
prediction = model.predict(new_X)
print("\nPrediction for new transaction:", "Fraud" if prediction[0]==1 else "Not Fraud")
