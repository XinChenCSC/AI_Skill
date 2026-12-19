function calc(p,m,c,l,fee=15,refund=3.4,fixed=108.25,hours=20,wage=30,tax=25,target=3000,month=24,service=1){
const v=service,net=p*(1-fee/100)*(1-refund/100)/m-v,u=net-c*l/100/m,
count=x=>u>0?Math.ceil(x/u):Infinity,cash=count(target+fixed),labor=count(target+fixed+hours*wage),take=count((target+hours*wage)/(1-tax/100)+fixed)
let factor=0;for(let t=0;t<month;t++)factor+=(1-l/100)**Math.floor(t/m)
const add=Math.ceil(labor/factor),active=add*factor,growthNet=active*net-c*add-fixed-hours*wage
return {p,m,c,l,fee,refund,fixed,hours,wage,tax,target,month,net,u,cash,labor,take,replace:labor*l/100/m,add,active,growthNet,acquired:add*month,spend:add*c*month,steadyTargetAtMonth:factor*net>c?Math.ceil((target+fixed+hours*wage)/(factor*net-c)):Infinity}}
module.exports=calc;
if(require.main===module){let [price=149,cac=30,ret=30.7,service=1,hours=20]=process.argv.slice(2).map(Number);if(![price,cac,ret,service,hours].every(Number.isFinite)||Math.min(price,cac,ret,service,hours)<0||ret>100||price===0)throw Error("Invalid inputs");let a=calc(price,12,cac,100-ret,15,3.4,108.25,hours,30,25,3000,24,service);console.log({monthlyContribution:a.u,operating:a.cash,afterLabor:a.labor,withReserve:a.take,monthlyAddsAt24:a.steadyTargetAtMonth})}
