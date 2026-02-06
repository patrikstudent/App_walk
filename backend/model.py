



# import
from tensorflow.keras.applications.resnet50 import ResNet50, preprocess_input, decode_predictions
from tensorflow.keras.preprocessing import image
import numpy as np
from io import BytesIO

# Load model
model = ResNet50(weights='imagenet')

def check_objects(file_storage):
    
    #file_storage: this is an erkzeug FileStorage object that Flask controls    
    
    #Read file into memory
    img_bytes = file_storage.read()
    img = image.load_img(BytesIO(img_bytes), target_size=(224, 224))

    x = image.img_to_array(img)
    x = np.expand_dims(x, axis=0)
    x = preprocess_input(x)

    # Make prediction
    
    pred = model.predict(x, verbose=0)
    
    # top 5 predictions (prints to console)
    decoded_top5 = decode_predictions(pred, top=5)[0]
    print("Top 5 predictions:", decoded_top5)

    # Check for soccer ball or tractor
    for _, class_name, prob in decoded_top5:
        if class_name == "soccer_ball" and prob >= 0.8:
            return {"passed": True, "object": "soccer_ball"}
        elif class_name == "tractor" and prob >= 0.75:
            return {"passed": True, "object": "tractor"}

    # If nothing matched
    return {"passed": False, "object": None}






