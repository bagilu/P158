"""Render shared static layout. Run after editing templates or page bodies."""
from pathlib import Path
import re
for name in ['index.html','flags.html','tour.html','puzzle.html','delivery.html']:
 p=Path(name);s=p.read_text()
 h=Path('templates/header.html').read_text().rstrip().replace('{{STUDENT_CURRENT}}','aria-current="location"' if name=='flags.html' else '')
 f=Path('templates/footer.html').read_text().rstrip()
 s=re.sub(r'<header\b.*?</header>',lambda _:h,s,flags=re.S)
 s=re.sub(r'<footer\b.*?</footer>',lambda _:f,s,flags=re.S)
 p.write_text(s)



