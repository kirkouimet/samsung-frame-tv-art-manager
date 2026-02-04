#!/bin/bash

python3 -m venv venv

# Activate the virtual environment
source venv/bin/activate

# Run art.py
python3 art.py

# Deactivate the virtual environment after running the script
deactivate

