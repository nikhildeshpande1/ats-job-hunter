#!/usr/bin/env python3
import sys
import json
import urllib.parse
import urllib.request
from html.parser import HTMLParser

class GoogleParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.jobs = []
        self.current_result = {}
        self.in_title = False
        self.in_snippet = False
        
    def handle_starttag(self, tag, attrs):
        try:
            attrs_dict = dict(attrs)
            if tag == 'a' and 'href' in attrs_dict:
                href = attrs_dict['href']
                if '/url?q=' in href:
                    url = href.split('/url?q=')[1].split('&')[0]
                    url = urllib.parse.unquote(url)
                    if any(x in url for x in ['lever.co', 'greenhouse.io', 'ashbyhq.com']):
                        self.current_result['url'] = url
                        self.current_result['company'] = self.extract_company(url)
            elif tag == 'h3':
                self.in_title = True
            elif tag in ['div', 'span'] and 'class' in attrs_dict:
                if any(x in attrs_dict['class'] for x in ['VwiC3b', 'yXK7lf', 'st']):
                    self.in_snippet = True
        except Exception as e:
            # Silently skip malformed tags
            pass
    
    def handle_data(self, data):
        try:
            if self.in_title and data.strip():
                self.current_result['title'] = data.strip()
            elif self.in_snippet and data.strip():
                self.current_result['snippet'] = data.strip()
        except Exception:
            pass
    
    def handle_endtag(self, tag):
        try:
            if tag == 'h3':
                self.in_title = False
            elif tag in ['div', 'span']:
                self.in_snippet = False
                if self.current_result.get('url') and self.current_result.get('title'):
                    self.jobs.append(self.current_result.copy())
                    self.current_result = {}
        except Exception:
            pass
    
    def extract_company(self, url):
        try:
            if 'lever.co' in url:
                return url.split('jobs.lever.co/')[1].split('/')[0]
            elif 'greenhouse.io' in url:
                return url.split('boards.greenhouse.io/')[1].split('/')[0]
            elif 'ashbyhq.com' in url:
                return url.split('jobs.ashbyhq.com/')[1].split('/')[0]
        except (IndexError, ValueError):
            pass
        return 'Unknown'

def main():
    if len(sys.argv) < 2 or not sys.argv[1].strip():
        sys.stderr.write("Error: No search query provided\n")
        print(json.dumps([]))
        sys.exit(1)
    
    query = sys.argv[1]
    url = f"https://www.google.com/search?q={urllib.parse.quote(query)}&tbs=qdr:w&num=50"
    
    req = urllib.request.Request(url, headers={
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    })
    
    try:
        with urllib.request.urlopen(req, timeout=10) as response:
            html = response.read().decode('utf-8')
            parser = GoogleParser()
            parser.feed(html)
            print(json.dumps(parser.jobs))
    except urllib.error.HTTPError as e:
        sys.stderr.write(f"HTTP Error: {e.code} - {e.reason}\n")
        print(json.dumps([]))
        sys.exit(1)
    except urllib.error.URLError as e:
        sys.stderr.write(f"URL Error: {e.reason}\n")
        print(json.dumps([]))
        sys.exit(1)
    except Exception as e:
        sys.stderr.write(f"Unexpected error: {str(e)}\n")
        print(json.dumps([]))
        sys.exit(1)

if __name__ == '__main__':
    main()
