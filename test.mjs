import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
const s={getItem(){return this.v},setItem(_,v){this.v=v}};
s.v='{"version":1,"dark":true}';
assert.equal(api.load(s,'ui'),'dark');
api.save(s,'ui','light');
assert.equal(api.load(s,'ui'),'light');
s.v='corrupt';assert.equal(api.load(s,'ui'),'system');
