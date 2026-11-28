import re
import glob

files = glob.glob('client/src/**/*.tsx', recursive=True)

for file_path in files:
    with open(file_path, 'r', encoding='utf-8') as f:
        text = f.read()

    urls = sorted(list(set(re.findall(r'https?://[^\s"\'`,]+', text))))
    imgs = sorted(list(set(re.findall(r'"(/[^"\'\s]+\.(?:webp|png|jpg|jpeg|svg|pdf))"', text))))

    if urls or imgs:
        print(f"\n=================== {file_path} ===================")
        if urls:
            print("URLS:")
            for u in urls:
                print("  ", u)
        if imgs:
            print("IMGS:")
            for i in imgs:
                print("  ", i)
