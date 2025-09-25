@echo off

if not exist build (
    mkdir build
)

tar -a -c -f build\gtcpm_void_miner_kubejs.zip server_scripts startup_scripts

tar -a -c -f build\gtcpm_void_miner_assets.zip assets pack.mcmeta

echo OK!
