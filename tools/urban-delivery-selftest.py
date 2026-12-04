from pathlib import Path
import json,hashlib,re
root=Path(__file__).resolve().parents[1];base=root/'content/official/miru-urban-secrets-v09'
manifest=json.loads((base/'image_manifest.json').read_text());assert len(manifest)==157
for x in manifest:
 for ext in ['jpg','webp']:
  p=root/'art/official/urban-secrets-v09'/x[ext].removeprefix('assets/')
  assert p.is_file(),str(p)
  assert hashlib.sha256(p.read_bytes()).hexdigest()==x['sha256_'+ext],str(p)
allgames=json.loads((base/'production/additional_games.json').read_text());assert len(allgames)==78
for st in ['office','friday','ex']:
 d=base/st/'integration';release=json.loads((d/'release.json').read_text());assert release['chapters']==16 and release['scenes']==48 and release['games']==32
 amap=json.loads((root/'art/official'/f"{release['work_id']}.json").read_text());assert len(amap['scene_present'])==48
 assert len(amap['urban_v09']['final_flags'])==4
 for role in amap['urban_v09']['characters']:
  assert role['romanceable']==(role['canonical'] in ['Adrian','Daniel','Ryan'])
 for k,url in amap.items():
  if not isinstance(url,str) or not url.startswith('https://miru.plus/'):continue
  assert (root/url.removeprefix('https://miru.plus/')).is_file(),(k,url)
 for loc in ['zh-CN','zh-TW','en-US','ja','ko','es']:
  text=(d/f'script.{loc}.md').read_text();chapters=re.split(r'(?=^# CHAPTER \d+)',text,flags=re.M)
  chapters=[c for c in chapters if c.strip()];assert len(chapters)==16
  assert text.count('⟦BG|')==48
  assert text.count('⟦DONE|')==32
  for i,ch in enumerate(chapters):
   assert ch.count('⟦MG|')==2,(st,loc,i+1)
   assert ch.count('⟦BG|')==3
   assert len(re.findall(r'^#### [A-D][｜|]',ch,re.M))==(4 if i==15 else 2)
print('Urban delivery: 157 JPG/WebP hash pairs, all public media paths, 18 imports × 16 chapters, exact two games/chapter, four exclusive endings and isolated romance roles passed.')
