import{r as h}from"./iframe-Dzf52GVN.js";import{j as r,k as i}from"./RechartsWrapper-DRPKwCAa.js";import{d as p,f as d,c as l}from"./zIndexSlice-lLuRlu91.js";const s=t=>{const{chartData:e}=t,a=d(),o=l();return h.useEffect(()=>o?()=>{}:(a(r(e)),()=>{a(r(void 0))}),[e,a,o]),null},n=t=>{const{computedData:e}=t,a=d();return h.useEffect(()=>(a(i(e)),()=>{a(r(void 0))}),[e,a]),null},u=t=>t.chartData.chartData,c=()=>p(u);try{s.displayName="ChartDataContextProvider",s.__docgenInfo={description:"",displayName:"ChartDataContextProvider",filePath:"/__w/recharts/recharts/src/context/chartDataContext.tsx",methods:[],props:{chartData:{defaultValue:null,declarations:[{fileName:"recharts/src/context/chartDataContext.tsx",name:"TypeLiteral"}],description:"",name:"chartData",required:!0,tags:{},type:{name:"ChartData | undefined"}}},tags:{}}}catch{}try{n.displayName="SetComputedData",n.__docgenInfo={description:"",displayName:"SetComputedData",filePath:"/__w/recharts/recharts/src/context/chartDataContext.tsx",methods:[],props:{computedData:{defaultValue:null,declarations:[{fileName:"recharts/src/context/chartDataContext.tsx",name:"TypeLiteral"}],description:"",name:"computedData",required:!0,tags:{},type:{name:"unknown"}}},tags:{}}}catch{}try{c.displayName="useChartData",c.__docgenInfo={description:`"data" is the data of the chart - it has no type because this part of recharts is very flexible.
Basically it's an array of "something" and then there's the dataKey property in various places
that's meant to pull other things away from the data.

Some charts have \`data\` defined on the chart root, and they will return the array through this hook.
For example: <ComposedChart data={data} />.

Other charts, such as Pie, have data defined on individual graphical elements.
These charts will return \`undefined\` through this hook, and you need to read the data from children.
For example: <PieChart><Pie data={data} />

Some charts also allow setting both - data on the parent, and data on the children at the same time!
However, this particular selector will only return the ones defined on the parent.`,displayName:"useChartData",filePath:"/__w/recharts/recharts/src/context/chartDataContext.tsx",methods:[],props:{},tags:{deprecated:"use one of the other selectors instead - which one, depends on how do you identify the applicable graphical items.",return:"data array for some charts and undefined for other"}}}catch{}export{s as C,n as S,c as u};
