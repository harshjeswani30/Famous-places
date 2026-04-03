import os
import glob
import re

places_dir = r"d:\Famous Places\places"
for filepath in glob.glob(os.path.join(places_dir, "*.html")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    # match framer-motion and gsap script tags
    content = re.sub(r'[\t ]*<script src="https://cdnjs\.cloudflare\.com/ajax/libs/(?:gsap|framer-motion)/.*?></script>[\r\n]*', '', content)
    # match <!-- Motion --> tag
    content = re.sub(r'[\t ]*<!-- Motion -->[\r\n]*', '', content)

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
print("done")
