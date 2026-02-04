import sys
import logging
import os
import random
import json
import argparse

sys.path.append('../')

from samsungtvws import SamsungTVWS

# Increase debug level
# logging.basicConfig(level=logging.INFO)
logging.basicConfig(level=logging.DEBUG)

# Set your TVs local IP address. Highly recommend using a static IP address for your TV.
tv = SamsungTVWS('10.10.17.1')

# Check if TV is reachable in debug mode
# try:
# 		logging.info('Checking if the TV can be reached.')
# 		info = tv.rest_device_info()
# 		logging.info('If you do not see an error, your TV could be reached.')
# 		sys.exit()
# except Exception as e:
# 		logging.error('Could not reach the TV: ' + str(e))
# 		sys.exit()

# Checks if the TV supports art mode
art_mode = tv.art().supported()

# Log the art mode
logging.info('Art mode is supported: ' + str(art_mode))

if art_mode == True:
		# Upload art Arms.jpg
		file_path = 'Arms.jpg'

		# Read the file contents
		with open(file_path, 'rb') as f:
			data = f.read()
		
		logging.info('Uploading image: ' + file_path)
		
		# Upload the image and get the remote filename
		remote_filename = tv.art().upload(data, file_type='JPEG', matte="none", portrait_matte="none")

		# Log the remote filename
		logging.info('Remote filename: ' + remote_filename)
		
		# Select the uploaded image
		tv.art().select_image(remote_filename, show=True)
		
		logging.info('Successfully uploaded and selected: ' + file_path)
