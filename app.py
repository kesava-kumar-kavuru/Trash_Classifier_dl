from flask import Flask, render_template, request, jsonify
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
import numpy as np
import os

app = Flask(__name__)
model = load_model('trash_classifier_model.h5')

# Class names corresponding to your dataset
class_names = ['cardboard', 'glass', 'metal', 'paper', 'plastic', 'trash']


# Disposal advice for each class
disposal_suggestions = {
    'plastic': 'Recyclable - Put in recycling bin',
    'paper': 'Recyclable - Put in recycling bin',
    'glass': 'Recyclable - Put in recycling bin',
    'metal': 'Recyclable - Put in recycling bin',
    'cardboard': 'Recyclable - Put in recycling bin',
    'trash': 'Non-recyclable - Dispose properly',
}

# Additional info for frontend
disposal_instructions = {
    'plastic': 'Rinse and place in recycling bin.',
    'paper': 'Keep dry and recycle.',
    'glass': 'Recycle after cleaning.',
    'metal': 'Recycle after cleaning.',
    'cardboard': 'Flatten and recycle.',
    'trash': 'Dispose in general waste bin.',
}

is_recyclable = {
    'plastic': True,
    'paper': True,
    'glass': True,
    'metal': True,
    'cardboard': True,
    'trash': False,
}

tips = {
    'plastic': ['Remove caps', 'Rinse before recycling'],
    'paper': ['Avoid wet paper', 'Remove staples'],
    'glass': ['Do not break', 'Rinse before recycling'],
    'metal': ['Rinse cans', 'Remove labels if possible'],
    'cardboard': ['Flatten boxes', 'Remove tape'],
    'trash': ['Avoid mixing with recyclables'],
}

def prepare_image(img_path):
    img = image.load_img(img_path, target_size=(224,224))
    x = image.img_to_array(img)
    x = np.expand_dims(x, axis=0)
    x /= 255.
    return x


# Remove HTML rendering routes; only API remains for React frontend

@app.route('/api/classify', methods=['POST'])
def api_classify():
    file = request.files.get('file')
    if not file:
        return jsonify({'error': 'No file uploaded'}), 400

    file_path = os.path.join('static', file.filename)
    os.makedirs('static', exist_ok=True)
    file.save(file_path)

    img = prepare_image(file_path)
    preds = model.predict(img)
    class_idx = int(np.argmax(preds))
    class_label = class_names[class_idx]
    confidence = float(preds[0][class_idx])
    advice = disposal_suggestions[class_label]

    return jsonify({
        'category': class_label,
        'confidence': confidence,
        'advice': advice,
        'image_url': file_path,
        'disposalInstructions': disposal_instructions[class_label],
        'isRecyclable': is_recyclable[class_label],
        'tips': tips[class_label]
    })

if __name__ == '__main__':
    app.run(debug=True)
