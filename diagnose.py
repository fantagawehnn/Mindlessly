import urllib.request,json
for u in ['https://en.wikipedia.org/w/api.php?format=json&action=query&list=search&srsearch=servant+leadership','https://www.ebi.ac.uk/europepmc/webservices/rest/search?format=json&pageSize=3&query=TITLE:%22servant%20leadership%22']:
    try:
        r=urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mindlessly-Diagnose'}),timeout=20);d=json.load(r);print('OK',r.status,u.split('/')[2],'Treffer:',d.get('hitCount') or len(d.get('query',{}).get('search',[])))
    except Exception as e: print('FEHLER',u.split('/')[2],e)
input('Enter zum Schließen')
