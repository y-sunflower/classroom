---
icon: lucide/folder-code
---

## What each tool does

| Tool     | Explanation                                                                                   |
| -------- | --------------------------------------------------------------------------------------------- |
| Python   | A programming language that we will use in later sessions to work with data                   |
| Positron | The application where you open projects, notebooks, data, and results                         |
| `uv`     | A tool that installs Python versions and packages and keeps a project's environment organised |

## install Positron

- Open the official [Positron download page](https://positron.posit.co/download).
- Download the installer for your operating system.
- Install and open Positron.
- (Optional but recommended) Go to the extensions pane and install the following:
   - Error Lens
   - Ruff
   - ty

## check or install `uv`

=== "Mac/Linux"

    Open the **Terminal** application and paste:

    ``` sh
    curl -LsSf https://astral.sh/uv/install.sh | sh
    ```

=== "Windows PowerShell"

    Open the **PowerShell** application and paste:

    ``` powershell
    irm https://astral.sh/uv/install.ps1 | iex
    ```

To verify it's actually installed:

- In Positron, open **View > Terminal**.
- Type the command below and press Enter.

```text
uv --version
```

If a version number appears, `uv` is ready.

The [official `uv` installation page](https://docs.astral.sh/uv/getting-started/installation/) lists alternative installation methods.

!!! note "If installation is restricted"

    You do not need administrator rights for every installation method. If your network blocks the installer, continue with a neighbour and tell the instructor.

## create a project environment

The Positron menus may look slightly different across versions, but the workflow is the same.

- In Positron, choose **New > New Folder from Template**.
- Select **Python Project**.
- Choose a location such as your Documents folder and name the project `indigo-data`.
- When asked, create a `pyproject.toml` file.
- Choose **Create a new virtual environment**.
- Choose **`uv`** as the environment provider (default).
- Name the environment `.venv` (default).
- Choose the latest stable Python version offered by Positron, then select **Create**.

Positron may download Python through `uv` if Python is not already installed. This is expected. A new `.venv` folder should appear in the project, along with a `pyproject.toml` file.

## install one package and verify it can be used

We will install `polars` (among others), a common package for working with tables.

- Make sure the Positron terminal is open in the `indigo-data` project.
- Go to **Terminal**:

```sh
uv add polars
```

It should print something like this:

```sh
Using CPython 3.15.1
Creating virtual environment at: .venv
Resolved 3 packages in 132ms
      Built project @ file:///Users/josephbarbier/l/project
Installed 3 packages in 14ms
 + project==0.1.0 (from file:///Users/josephbarbier/l/project)
 + polars==2.1.0
 + polars-runtime-32==2.1.0
```

The command adds the package to the project and updates the project's environment.

- Go to **Console**.
- Copy the following code block, paste it, and press Enter:

```python
import sys
from importlib.metadata import version

print(f"Python executable: {sys.executable}")
print(f"Python version: {sys.version}")

packages = ["polars", "matplotlib", "scikit-learn", "streamlit", "joblib"]
for package in packages:
    try:
        print(f"✓ {package}: {version(package)}")
    except Exception as e:
        print(f"✗ {package}: {e}")
```

You have succeeded when the cell prints a Python path, a Python version, and a Polars version without errors.

??? info "Troubleshooting"

    **`uv` is not found:** close and reopen the terminal, then try `uv --version` again. If it still fails, use the official `uv` installation page or ask for help.

    **The `.venv` environment does not appear:** open the Command Palette and run **Interpreter: Discover All Interpreters**, then select the `.venv` environment.

    **The notebook uses the wrong environment:** click the kernel selector at the top of the notebook and choose the interpreter inside your project's `.venv` folder.

    **The package installation fails:** check your internet connection and the spelling of `uv add polars`. If the computer is managed by your school or company, ask the instructor rather than changing security settings yourself.

    For more detail, see Positron's [Python installation and environment guide](https://positron.posit.co/python-installations.html) and [first Python notebook tutorial](https://positron.posit.co/tutorial-get-started-ipynb.html).
