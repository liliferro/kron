import test from 'node:test';
import assert from 'node:assert/strict';
import {parsePropertyDetails,safeZillowUrl,zillowSearchUrl} from '../lib/property-details.ts';
test('reads labelled property facts including the supplied listing format',()=>{
 assert.deepEqual(parsePropertyDetails('4 beds\n3 baths\n2,076 sqft\n0.41 Acres Lot\n$285/sqft'),{sqft:2076,beds:4,baths:3});
 assert.deepEqual(parsePropertyDetails('0 bd · 1.5 ba · 650 sq ft'),{sqft:650,beds:0,baths:1.5});
 assert.deepEqual(parsePropertyDetails('4 habitaciones 3 baños 2076 ft²'),{sqft:2076,beds:4,baths:3});
});
test('does not use lot sizes, prices or ambiguous/missing facts as building measurements',()=>{
 assert.deepEqual(parsePropertyDetails('Lot size:\n10,000 sqft\n$285 sqft\n$592,400\n-- beds -- baths'),{});
 assert.deepEqual(parsePropertyDetails('10,000 sqft lot\n4 beds 3 baths'),{beds:4,baths:3});
 assert.deepEqual(parsePropertyDetails('4 beds 3 baths 2,076 sqft\n5 beds 4 baths 3,000 sqft'),{});
 assert.deepEqual(parsePropertyDetails('2,07 sqft 3,5 baths'),{});
 assert.throws(()=>parsePropertyDetails('a'.repeat(30001)));
});
test('only accepts HTTPS Zillow reference links and encodes address searches',()=>{
 assert.equal(safeZillowUrl('https://www.zillow.com/homedetails/test/123_zpid/'),'https://www.zillow.com/homedetails/test/123_zpid/');
 for(const link of ['javascript:alert(1)','https://zillow.com.evil.test/x','http://zillow.com/','https://user:password@www.zillow.com/'])assert.equal(safeZillowUrl(link),undefined);
 const url=new URL(zillowSearchUrl('123 Main St #4, Miami FL 33101'));assert.equal(url.hostname,'www.zillow.com');assert.equal(url.hash,'');assert.ok(url.pathname.includes('%234'));
});
