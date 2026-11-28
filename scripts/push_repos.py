import os
import shutil
import subprocess
import sys

def run_cmd(cmd, cwd=None):
    print(f"Running: {' '.join(cmd)} in {cwd or os.getcwd()}")
    env = os.environ.copy()
    env["GIT_TERMINAL_PROMPT"] = "0"
    res = subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)
    if res.stdout:
        print(res.stdout)
    if res.stderr:
        print(res.stderr, file=sys.stderr)
    if res.returncode != 0:
        raise RuntimeError(f"Command failed with code {res.returncode}")
    return res

def push_movie_recsys():
    src = os.path.abspath(r"doc Rizky\foto publikasi jurnal dan projek\Sistem rekomendasi film\flask-movie-recommendation")
    dest = os.path.abspath(r"scratch\temp_movie_repo")
    if os.path.exists(dest):
        shutil.rmtree(dest)
    shutil.copytree(src, dest)
    
    remote_url = "https://github.com/Rizky-777/Flask-Movie-Recommendation-JITET.git"
    
    run_cmd(["git", "init"], cwd=dest)
    run_cmd(["git", "config", "user.name", "Rizky Maulana Harahap"], cwd=dest)
    run_cmd(["git", "config", "user.email", "227007098@student.unsil.ac.id"], cwd=dest)
    run_cmd(["git", "checkout", "-B", "main"], cwd=dest)
    run_cmd(["git", "add", "."], cwd=dest)
    run_cmd(["git", "commit", "-m", "Initial commit: Content-Based Movie Recommendation System with TF-IDF & Cosine Similarity (JITET)"], cwd=dest)
    run_cmd(["git", "remote", "add", "origin", remote_url], cwd=dest)
    run_cmd(["git", "push", "-u", "origin", "main", "--force"], cwd=dest)
    print(">>> Movie Recsys successfully pushed to GitHub!")

def push_supermarket():
    src = os.path.abspath(r"doc Rizky\supermarket-20261128T130909Z-1-001\supermarket")
    dest = os.path.abspath(r"scratch\temp_supermarket_repo")
    if os.path.exists(dest):
        shutil.rmtree(dest)
    shutil.copytree(src, dest)
    
    # Add .gitignore for supermarket if needed (e.g. huge temp files)
    gitignore_path = os.path.join(dest, ".gitignore")
    if not os.path.exists(gitignore_path):
        with open(gitignore_path, "w", encoding="utf-8") as f:
            f.write("node_modules/\n.DS_Store\nThumbs.db\n")
            
    remote_url = "https://github.com/Rizky-777/Supermarket-MultiTenant-SaaS.git"
    
    run_cmd(["git", "init"], cwd=dest)
    run_cmd(["git", "config", "user.name", "Rizky Maulana Harahap"], cwd=dest)
    run_cmd(["git", "config", "user.email", "227007098@student.unsil.ac.id"], cwd=dest)
    run_cmd(["git", "checkout", "-B", "main"], cwd=dest)
    run_cmd(["git", "add", "."], cwd=dest)
    run_cmd(["git", "commit", "-m", "Initial commit: Multi-Tenant Supermarket POS & Inventory Management SaaS"], cwd=dest)
    run_cmd(["git", "remote", "add", "origin", remote_url], cwd=dest)
    run_cmd(["git", "push", "-u", "origin", "main", "--force"], cwd=dest)
    print(">>> Supermarket SaaS successfully pushed to GitHub!")

if __name__ == "__main__":
    push_movie_recsys()
    push_supermarket()
