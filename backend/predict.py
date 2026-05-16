import sys
import numpy as np
import pickle

model = pickle.load(open('model.pkl', 'rb'))

input_data = np.array([[
    float(sys.argv[1]),
    float(sys.argv[2]),
    float(sys.argv[3]),
    float(sys.argv[4]),
    float(sys.argv[5]),
    float(sys.argv[6]),
    float(sys.argv[7]),
    float(sys.argv[8])
]])

prediction = model.predict(input_data)

if prediction[0] == 1:
    print('Person has Diabetes')
else:
    print('Person does not have Diabetes')