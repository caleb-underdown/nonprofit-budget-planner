const $=s=>document.getElementById(s), usd=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0})
const programs=[['Meadow Preschool',36,16000,600],['Brook Day Out',24,10000,450]],presets=[[30,560,126000,20,360,54000],[27,560,126000,18,360,54000],[30,560,132300,20,360,56700],[36,560,126000,24,360,54000]]
$('inputs').innerHTML=programs.map(([name,cap],i)=>`<fieldset><legend>${name}</legend>${['Children','Monthly tuition','Annual payroll'].map((s,j)=>`<label>${s}<output></output><input type="range" min="${[0,200,30000][j]}" max="${[cap,850,190000][j]}" step="${[1,10,100][j]}"></label>`).join('')}</fieldset>`).join('')
const ranges=[...document.querySelectorAll('input')],buttons=[...document.querySelectorAll('#presets button')]
let rows
function render(){
const vals=ranges.map((r,i)=>{r.previousElementSibling.value=i%3?usd(+r.value):r.value;return +r.value})
buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(vals.join()==presets[i].join())))
rows=programs.map(([name,cap,fixed,sup],i)=>{
const [n,t,pay]=vals.slice(i*3),income=n*t*10,cost=pay+fixed+n*sup,be=Math.ceil((pay+fixed)/(t*10-sup))
return [name,n,t,pay,fixed,n*sup,income,cost,income-cost,be,cap]})
let [income,cost,net]=[6,7,8].map(j=>rows[0][j]+rows[1][j]),reserve=40000+net,months=12*reserve/cost
$('totals').innerHTML=['Tuition revenue','Expenses','Operating result','Closing reserves'].map((t,i)=>`<div>${t}<strong>${usd([income,cost,net,reserve][i])}</strong>${[vals[0]+vals[3]+' of 60 seats','Including supplies',income?(100*net/income).toFixed(1)+'% margin':'No tuition',reserve<0?'Funding gap':months.toFixed(2)+' months'][i]}</div>`).join('')
$('comparison').innerHTML=rows.map(([name,n,t,p,f,s,r,c,v,b,cap])=>`<h3>${name} <span>${usd(v)}</span></h3>`+['Revenue','Costs'].map((x,i)=>`<div class="barline">${x}<i style="width:${[r,c][i]*100/Math.max(r,c,1)}%"></i><b>${usd([r,c][i])}</b></div>`).join('')+`<p>Break-even at ${b} seats · ${b>cap?'Exceeds capacity by '+(b-cap):n<b?b-n+' more needed':n-b+' above break-even'}</p>`).join('')
$('decision').innerHTML=`<b>${net<0?'Close the operating gap':net===0?'Operating at break-even':'Operating surplus'}</b><br>${reserve<cost/6?'Find '+usd(Math.ceil(cost/6-reserve))+' to reach two months of reserves.':'Reserves cover at least two months of spending.'} ${rows.some(r=>r[9]>r[10])?'Revisit pricing or costs. Full enrollment alone cannot balance every program.':rows.some(r=>r[8]<0)?'Check enrollment commitments before relying on transfers between programs.':'Verify staffing coverage before adding seats.'}`
}
buttons.forEach((b,i)=>b.onclick=()=>{ranges.forEach((r,j)=>r.value=presets[i][j]);render()})
$('inputs').oninput=render
$('csv').onclick=()=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Fictional program,Children,Monthly tuition,Payroll,Fixed,Supplies,Revenue,Expenses,Result,Break-even,Capacity\r\n'+rows.join('\r\n')],{type:'text/csv'}));a.download='Program-plan.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)}
buttons[0].click()
