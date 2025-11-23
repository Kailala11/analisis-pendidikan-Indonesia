from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

setup(
    name="analisis-pendidikan-indonesia",
    version="1.0.0",
    author="Your Name",
    author_email="your.email@example.com",
    description="Analisis Data Science Pendidikan Indonesia 2023-2024",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/your-username/analisis-pendidikan-indonesia",
    project_urls={
        "Bug Reports": "https://github.com/your-username/analisis-pendidikan-indonesia/issues",
        "Source": "https://github.com/your-username/analisis-pendidikan-indonesia",
        "Documentation": "https://github.com/your-username/analisis-pendidikan-indonesia#readme",
    },
    classifiers=[
        "Development Status :: 5 - Production/Stable",
        "Intended Audience :: Education",
        "Intended Audience :: Science/Research",
        "Topic :: Scientific/Engineering :: Information Analysis",
        "Topic :: Education",
        "License :: OSI Approved :: MIT License",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.12",
        "Programming Language :: JavaScript",
        "Natural Language :: Indonesian",
        "Operating System :: OS Independent",
    ],
    keywords="data-science education indonesia analytics statistics visualization BPS",
    packages=find_packages(),
    python_requires=">=3.12",
    install_requires=[
        "pandas>=2.0.0",
        "numpy>=1.24.0",
        "matplotlib>=3.7.0",
        "seaborn>=0.12.0",
        "scipy>=1.10.0",
    ],
    extras_require={
        "dev": [
            "pytest>=7.0",
            "black>=23.0",
            "flake8>=6.0",
            "pylint>=2.17",
        ],
    },
    entry_points={
        "console_scripts": [
            "analisis-pendidikan=analisis_pendidikan_indonesia:main",
        ],
    },
)
