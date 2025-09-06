import os
import django
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'ecofinds_backend.settings')
django.setup()
from seed import run
run()
