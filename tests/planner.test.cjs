const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const fields={},inputs=Array.from({length:6},()=>({previousElementSibling:{}}))
const buttons=Array.from({length:4},()=>({setAttribute(){},click(){this.onclick()}}))
const document={getElementById:k=>fields[k]??={},querySelectorAll:s=>s==='input'?inputs:buttons}
vm.runInNewContext(fs.readFileSync('dist/planner.js','utf8'),{document})
for(const [i,net] of [7000,-14300,-2000,49600].entries()){
 buttons[i].click()
 for(const value of [net,40000+net])assert.ok(fields.totals.innerHTML.includes(value.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})))
}
