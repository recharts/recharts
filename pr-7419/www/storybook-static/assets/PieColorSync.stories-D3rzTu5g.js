import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as p,j as d}from"./zIndexSlice-V8uPcAtV.js";import{n as e,t as o}from"./Legend-DHC5KGmp.js";import{n as s,t as c}from"./Tooltip-kRDfJPAr.js";import{n as l,t as u}from"./Sector-Bw0zu91N.js";import{i,n as f,r,t as m}from"./PieChart-DPGfGu0m.js";var h,g,_,v,y,b;function x(){return(x=n((()=>{h=a(t()),e(),i(),f(),d(),l(),s(),g=[{name:`Group A`,value:400,fill:`#0088FE`},{name:`Group B`,value:300,fill:`#00C49F`},{name:`Group C`,value:300,fill:`#FFBB28`},{name:`Group D`,value:200,fill:`#FF8042`}],_=({payload:a,...n})=>h.createElement(u,{...n,fill:a.fill}),v={component:r},y={render:a=>h.createElement(p,{width:`100%`,height:500},h.createElement(m,{width:400,height:400},h.createElement(r,{data:g,dataKey:`value`,nameKey:`name`,...a,shape:_}),h.createElement(o,null),h.createElement(c,null))),args:{cx:`50%`,cy:`50%`,fill:`#8884d8`,innerRadius:60,outerRadius:80}},b=[`PieColorSync`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <PieChart width={400} height={400}>
          <Pie data={data} dataKey="value" nameKey="name" {...args} shape={renderSectorWithCustomShapeColor} />
          <Legend />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>;
  },
  args: {
    cx: '50%',
    cy: '50%',
    fill: '#8884d8',
    innerRadius: 60,
    outerRadius: 80
  }
}`,...y.parameters?.docs?.source}}}})))()}x();export{y as PieColorSync,b as __namedExportsOrder,v as default};