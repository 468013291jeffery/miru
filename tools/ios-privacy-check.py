#!/usr/bin/env python3
"""Validate source wiring and, when supplied, the actual compiled .app. No network."""
import argparse
import pathlib
import plistlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[1]
parser = argparse.ArgumentParser()
parser.add_argument('--app', type=pathlib.Path)
args = parser.parse_args()

def read(path):
    with path.open('rb') as f:
        return plistlib.load(f)

def validate(path):
    data = read(path)
    assert data['NSPrivacyTracking'] is False, path
    assert data['NSPrivacyTrackingDomains'] == [], path
    reasons = {r['NSPrivacyAccessedAPIType']: r['NSPrivacyAccessedAPITypeReasons'] for r in data['NSPrivacyAccessedAPITypes']}
    assert '35F9.1' in reasons.get('NSPrivacyAccessedAPICategorySystemBootTime', []), 'native recording uses systemUptime'
    rows = data['NSPrivacyCollectedDataTypes']
    names = {r['NSPrivacyCollectedDataType'] for r in rows}
    assert len(names) == len(rows), 'duplicate data categories'
    for name in ('EmailAddress', 'UserID', 'AudioData', 'PurchaseHistory', 'OtherUserContent'):
        assert 'NSPrivacyCollectedDataType'+name in names, name
    for row in rows:
        assert row['NSPrivacyCollectedDataTypeTracking'] is False
        assert isinstance(row['NSPrivacyCollectedDataTypeLinked'], bool)
        assert row['NSPrivacyCollectedDataTypePurposes']
    return data

source = ROOT/'native/ios/App/App/PrivacyInfo.xcprivacy'
validate(source)
project = (ROOT/'native/ios/App/App.xcodeproj/project.pbxproj').read_text()
object_ids = re.findall(r'^\s*([A-F0-9]{24}) /\*.*?\*/ = \{', project, re.MULTILINE)
assert len(object_ids) == len(set(object_ids)), 'duplicate Xcode object IDs can turn a resource into another build-phase object'
resource_phase = project.split('/* Begin PBXResourcesBuildPhase section */')[1].split('/* End PBXResourcesBuildPhase section */')[0]
assert 'PrivacyInfo.xcprivacy in Resources' in resource_phase, 'manifest must belong to the App Resources phase'
assert read(ROOT/'native/ios/App/App/Info.plist')['UIRequiredDeviceCapabilities'] == ['arm64']
assert not (ROOT/'native/ios-audio.js').exists(), 'obsolete audio router must be removed'
if args.app:
    app = args.app.resolve()
    assert validate(app/'PrivacyInfo.xcprivacy') == read(source), 'compiled app manifest differs from source'
    info = read(app/'Info.plist')
    assert info['UIRequiredDeviceCapabilities'] == ['arm64']
    assert info['CFBundleIdentifier'] == 'com.miru.plus.app'
    assert info['MinimumOSVersion'] == '15.0'
    assert info.get('GIDClientID', '').endswith('.apps.googleusercontent.com')
    assert '$(' not in info['GIDClientID']
    manifests = list(app.rglob('PrivacyInfo.xcprivacy'))
    for sdk in ('Capacitor', 'Cordova', 'GoogleSignIn'):
        assert any(sdk.lower() in str(p.relative_to(app)).lower() for p in manifests), 'missing SDK manifest: '+sdk
    assert not (app/'public/ios-audio.js').exists()
    print('PASS actual app: application manifest, SDK manifests, arm64, OAuth config; '+str(len(manifests))+' manifests')
else:
    print('PASS source: app privacy manifest, resource membership, arm64 and obsolete router exclusion')
