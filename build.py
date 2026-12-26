"""Used by the GitHub build. 'web' prepares the app files, 'android' customises the Android project."""
import glob, hashlib, os, re, shutil, sys, urllib.request
from urllib.parse import urljoin

AGENT = 'Mozilla/5.0 (Linux; Android 13) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Mobile Safari/537.36'

def fetch(url):
    request = urllib.request.Request(url, headers={'User-Agent': AGENT})
    with urllib.request.urlopen(request, timeout=60) as response:
        return response.read()

def save(url):
    """Download a library so the app also works without internet. Returns the local file name."""
    path = url.split('?')[0]
    ext = os.path.splitext(path)[1]
    if 'fonts.googleapis.com' in url:
        ext = '.css'
    elif ext not in ('.js', '.css', '.woff2', '.woff', '.ttf'):
        ext = '.js'
    name = hashlib.md5(url.encode()).hexdigest()[:12] + ext
    data = fetch(url)
    if ext == '.css':
        def localise(match):
            link = match.group(1).strip('\'"')
            if link.startswith('data:'):
                return match.group(0)
            return 'url(%s)' % save(urljoin(url, link))
        data = re.sub(r'url\(([^)]+)\)', localise, data.decode()).encode()
    with open('www/vendor/' + name, 'wb') as out:
        out.write(data)
    return name

def web():
    shutil.rmtree('www', ignore_errors=True)
    os.makedirs('www/vendor')
    for name in ['app.js', 'manifest.json', 'icon-v3-192.png', 'icon-v3-512.png', 'apple-touch-icon-v3.png', 'badge-96.png',
                 'timetable.jpg', 'calendar-1.jpg', 'calendar-2.jpg']:
        shutil.copy(name, 'www/' + name)
    html = open('index.html', encoding='utf-8').read()

    def replace(match):
        tag, url = match.group(0), match.group(2)
        if tag.startswith('<link') and 'stylesheet' not in tag:
            return tag
        return tag.replace(url, 'vendor/' + save(url.replace('&amp;', '&')))

    html = re.sub(r'<(script|link)\b[^>]*?(?:src|href)="(https://[^"]+)"[^>]*>', replace, html)
    html = re.sub(r'\s(integrity|crossorigin)(="[^"]*")?', '', html)
    open('www/index.html', 'w', encoding='utf-8').write(html)

def edit(path, old, new):
    text = open(path, encoding='utf-8').read()
    if old not in text:
        sys.exit('Could not find %r in %s' % (old, path))
    open(path, 'w', encoding='utf-8').write(text.replace(old, new, 1))

def android():
    main = 'android/app/src/main/'
    res = main + 'res/'
    # Lets Android ring at the exact minute without an extra settings screen.
    edit(main + 'AndroidManifest.xml', '</manifest>',
         '    <uses-permission android:name="android.permission.USE_EXACT_ALARM" />\n</manifest>')

    # App icon, splash picture and status bar icon.
    os.makedirs(res + 'drawable-xxxhdpi', exist_ok=True)
    shutil.copy('icon-bg.png', res + 'drawable-xxxhdpi/progress_bg.png')
    shutil.copy('icon-fg.png', res + 'drawable-xxxhdpi/progress_fg.png')
    shutil.copy('badge-96.png', res + 'drawable-xxxhdpi/ic_stat_progress.png')
    adaptive = ('<?xml version="1.0" encoding="utf-8"?>\n'
                '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">\n'
                '    <background android:drawable="@drawable/progress_bg" />\n'
                '    <foreground android:drawable="@drawable/progress_fg" />\n'
                '</adaptive-icon>\n')
    for name in ('ic_launcher.xml', 'ic_launcher_round.xml'):
        os.makedirs(res + 'mipmap-anydpi-v26', exist_ok=True)
        open(res + 'mipmap-anydpi-v26/' + name, 'w').write(adaptive)
    for path in glob.glob(res + 'mipmap-*dpi/ic_launcher*.png'):
        if not path.endswith('_foreground.png'):
            shutil.copy('icon-v3-192.png', path)
    for path in glob.glob(res + 'drawable*/splash.png'):
        shutil.copy('icon-bg.png', path)

    # Same signing key every time, so a new APK installs over the old one and keeps your data.
    gradle = 'android/app/build.gradle'
    run = os.environ.get('GITHUB_RUN_NUMBER', '1')
    edit(gradle, 'versionCode 1', 'versionCode ' + run)
    with open(gradle, 'a') as out:
        out.write("\nandroid {\n    signingConfigs {\n        debug {\n"
                  "            storeFile file('../../release.keystore')\n"
                  "            storePassword 'progress123'\n            keyAlias 'progress'\n"
                  "            keyPassword 'progress123'\n        }\n    }\n}\n")

{'web': web, 'android': android}[sys.argv[1]]()
