#!/usr/bin/env python3
"""Populate a new immutable media version; never replace an existing file."""
import hashlib,json,os,tarfile,sys
from pathlib import Path,PurePosixPath
manifest_path,archive_path=sys.argv[1:3]
manifest=json.loads(Path(manifest_path).read_text())
assert manifest['version']=='b20'
target=Path('/var/www/miru-ios-assets/b20');previous=Path('/var/www/miru-ios-assets/b11')
assert target.is_dir() and not target.is_symlink()
files=manifest['files']
for name in files:
 p=PurePosixPath(name)
 assert not p.is_absolute() and '..' not in p.parts
with tarfile.open(archive_path) as archive:
 members={m.name:m for m in archive.getmembers()}
 assert all(name in files and member.isfile() for name,member in members.items())
 linked=uploaded=0
 for name,(size,digest) in files.items():
  out=target/name
  if out.exists():
   assert out.is_file() and not out.is_symlink()
   continue
  out.parent.mkdir(parents=True,exist_ok=True)
  if name in members:
   member=members[name];assert member.size==size
   data=archive.extractfile(member).read();assert hashlib.sha256(data).hexdigest()==digest
   with out.open('xb') as stream:stream.write(data)
   os.chmod(out,0o644);uploaded+=1
  else:
   old=previous/name;assert old.is_file() and not old.is_symlink()
   os.link(old,out);linked+=1
 total=0
 for name,(size,digest) in files.items():
  out=target/name;assert out.stat().st_size==size,name
  with out.open('rb') as stream:actual=hashlib.file_digest(stream,'sha256').hexdigest()
  assert actual==digest,name
  total+=size
result={'version':'b20','verified_files':len(files),'verified_bytes':total,'new_files':uploaded,'reused_files':linked,'source_main_commit':'559ff656f90744ab5e70230982fb424df1336df7'}
(target/'verification.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result))
