import os
import shutil
import random

# Path to your dataset
dataset_path = './trashnet'
train_path = './trashnet/train'
test_path = './trashnet/test'

# Classes
classes = ['trash', 'glass', 'cardboard', 'plastic', 'paper', 'metal']

# Create train and test directories with class subfolders
for split_folder in [train_path, test_path]:
    os.makedirs(split_folder, exist_ok=True)
    for cls in classes:
        os.makedirs(os.path.join(split_folder, cls), exist_ok=True)

# Split ratio
split_ratio = 0.8

for cls in classes:
    cls_folder = os.path.join(dataset_path, cls)
    images = os.listdir(cls_folder)
    random.shuffle(images)
    split_index = int(len(images) * split_ratio)
    train_images = images[:split_index]
    test_images = images[split_index:]

    # Copy images to train folder
    for img in train_images:
        shutil.copy(os.path.join(cls_folder, img), os.path.join(train_path, cls, img))
    # Copy images to test folder
    for img in test_images:
        shutil.copy(os.path.join(cls_folder, img), os.path.join(test_path, cls, img))

print("Dataset split completed!")
