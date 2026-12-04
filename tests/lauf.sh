#!/bin/sh
# Führt alle Tests mit JavaScriptCore aus. Exit-Code ungleich 0 bei Fehlern.
cd "$(dirname "$0")" || exit 2
/System/Library/Frameworks/JavaScriptCore.framework/Versions/Current/Helpers/jsc -m cli.js
