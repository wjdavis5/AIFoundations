import sys
from pathlib import Path

LABS_ROOT = Path(__file__).resolve().parent
if str(LABS_ROOT) not in sys.path:
    sys.path.insert(0, str(LABS_ROOT))

for subdir in sorted(LABS_ROOT.glob("lab*")):
    if subdir.is_dir() and str(subdir) not in sys.path:
        sys.path.insert(0, str(subdir))
