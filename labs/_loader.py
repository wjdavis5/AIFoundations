"""Shared module loader allowing all lab suites to run together via `pytest labs/`."""
import importlib.util
import os
import sys
from pathlib import Path
from types import ModuleType


def load_lab_module(lab_dir: Path, module_name: str) -> ModuleType:
    """Load `<lab_dir>/<impl>/<module_name>.py` using `AI201_IMPL` ('starter' or 'solution')."""
    impl = os.environ.get("AI201_IMPL", "starter").strip().lower()
    if impl in {"solution", "solutions"}:
        subdir = "solutions"
    elif impl == "starter":
        subdir = "starter"
    else:
        raise ValueError(f"Unsupported AI201_IMPL='{impl}'; expected 'starter' or 'solution'.")

    target = lab_dir / subdir / f"{module_name}.py"
    if not target.exists():
        raise FileNotFoundError(f"Lab module missing: {target}")

    # Ensure sibling helper files (e.g., topology.py, cluster.py) import cleanly
    lab_str = str(lab_dir)
    if lab_str not in sys.path:
        sys.path.insert(0, lab_str)

    unique_name = f"ai201s_{lab_dir.name.replace('-', '_')}_{subdir}_{module_name}"
    spec = importlib.util.spec_from_file_location(unique_name, target)
    if spec is None or spec.loader is None:
        raise ImportError(f"Could not create module spec for {target}")
    mod = importlib.util.module_from_spec(spec)
    sys.modules[unique_name] = mod
    spec.loader.exec_module(mod)
    return mod
