#!/usr/bin/env python3
import runpy
m=runpy.run_path(__file__.replace('extract-curated-sealother28.py','extract-curated-seal-print.py'))
m['run'].__globals__['CUTS']={'eating-food':(3,12,[680,556,770,687],4,'84777a55a3ba61f75f5576277d1adcbef6b21d11c8e0f682a3def459d60dba26')}
m['run'].__globals__['CUTS']['ritual-dance']=(3,19,[2000,869,2098,1002],1,'84777a55a3ba61f75f5576277d1adcbef6b21d11c8e0f682a3def459d60dba26')
m['run'].__globals__['CUTS']['black-sheep']=(4,43,[1673,520,1755,642],4,'a5313114f58a8458e3f9ac17ac9541699d7dcfe7bd18d67f7fa00c8ee19c2881')
if __name__=='__main__':
 import argparse
 p=argparse.ArgumentParser();p.add_argument('--check',action='store_true');p.add_argument('--source-dir');a=p.parse_args();m['run'](a.check,a.source_dir)
