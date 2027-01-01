import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as s,j as e}from"./zIndexSlice-Bm3BSw0t.js";import{i,n as o,r,t as c}from"./PieChart-cRmEwFpq.js";var l,u,d,f,p;function m(){return(m=n((()=>{l=a(t()),i(),o(),e(),u=[{value:`Luck`,percent:10,customRadius:140},{value:`Skill`,percent:20,customRadius:160},{value:`Concentrated power of will`,percent:15,customRadius:150},{value:`Pleasure`,percent:50,customRadius:190},{value:`Pain`,percent:50,customRadius:190},{value:`Reason to remember the name`,percent:100,customRadius:220}],d={component:r},f={render:a=>l.createElement(s,{width:`100%`,height:500},l.createElement(c,{width:400,height:400},l.createElement(r,{dataKey:`percent`,...a}))),args:{cx:`50%`,cy:`50%`,data:u,dataKey:`percent`,nameKey:`value`,fill:`#8884d8`,label:!0,outerRadius:a=>a.customRadius}},p=[`PieWithStep`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <PieChart width={400} height={400}>
          <Pie dataKey="percent" {...args} />
        </PieChart>
      </ResponsiveContainer>;
  },
  args: {
    cx: '50%',
    cy: '50%',
    data,
    dataKey: 'percent',
    nameKey: 'value',
    fill: '#8884d8',
    label: true,
    outerRadius: (element: any) => {
      return element.customRadius;
    }
  }
}`,...f.parameters?.docs?.source}}}})))()}m();export{f as PieWithStep,p as __namedExportsOrder,d as default};