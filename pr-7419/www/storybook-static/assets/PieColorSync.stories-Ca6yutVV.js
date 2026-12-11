import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Legend-BnTkmP0V.js";import{n as s,t as c}from"./Tooltip-CDTx4W1P.js";import{n as l,t as u}from"./Sector-DA55j595.js";import{i as d,n as f,r as p,t as m}from"./PieChart-CNz5S73t.js";var h,g,_,v,y,b;function x(){return(x=t((()=>{h=e(n()),a(),d(),f(),i(),l(),s(),g=[{name:`Group A`,value:400,fill:`#0088FE`},{name:`Group B`,value:300,fill:`#00C49F`},{name:`Group C`,value:300,fill:`#FFBB28`},{name:`Group D`,value:200,fill:`#FF8042`}],_=({payload:e,...t})=>h.createElement(u,{...t,fill:e.fill}),v={component:p},y={render:e=>h.createElement(r,{width:`100%`,height:500},h.createElement(m,{width:400,height:400},h.createElement(p,{data:g,dataKey:`value`,nameKey:`name`,...e,shape:_}),h.createElement(o,null),h.createElement(c,null))),args:{cx:`50%`,cy:`50%`,fill:`#8884d8`,innerRadius:60,outerRadius:80}},b=[`PieColorSync`],y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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