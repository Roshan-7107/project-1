import urllib.request
import re

url = "https://raw.githubusercontent.com/danielmiessler/SecLists/master/Passwords/Common-Credentials/10k-most-common.txt"

try:
    print("Downloading password list...")
    response = urllib.request.urlopen(url)
    lines = response.read().decode('utf-8').splitlines()
    
    # Get top 500, ignore very short/empty ones just in case
    top_500 = [pwd for pwd in lines if len(pwd.strip()) > 0][:50000]
    
    js_array = "const commonPasswords = " + str(top_500) + ";\n"
    
    filepath = r"c:\Users\HolyS\OneDrive\Desktop\new\js\apex.js"
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Replace the existing commonPasswords declaration
    # We look for "const commonPasswords = [...];"
    pattern = r"const commonPasswords = \[[^\]]*\];\s*"
    
    new_content = re.sub(pattern, js_array, content)
    
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(new_content)
        
    print(f"Successfully injected {len(top_500)} passwords into apex.js")

except Exception as e:
    print(f"Error: {e}")
