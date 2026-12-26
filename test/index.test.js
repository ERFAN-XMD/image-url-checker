const test=require('node:test');const assert=require('node:assert/strict');const{validateImageUrl,checkImageUrl}=require('../src');
test('validates image url',()=>assert.equal(validateImageUrl('https://example.com/a.webp').ok,true));
test('checks live image',async()=>{const r=await checkImageUrl('https://example.com/a.png',{fetchImpl:async()=>({ok:true,status:200,headers:{get:()=>'image/png'}})});assert.equal(r.live,true);});
