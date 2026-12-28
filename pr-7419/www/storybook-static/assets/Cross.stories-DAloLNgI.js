import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as r,j as i}from"./zIndexSlice-D8mr-6Ij.js";import{n as e,t as o}from"./Cross-BA7LzYix.js";import{n as s,t as c}from"./ComposedChart-DQ_fjavL.js";var l;function u(){return(u=n((()=>{l={className:{control:{type:`text`},table:{type:{summary:`string`},category:`Style`}},height:{description:`Height of the cross in pixels.`,table:{type:{summary:`number | string`},category:`General`}},left:{description:`The x-coordinate of the top left point in the boundary box of the cross.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},top:{description:`The y-coordinate of the top left point in the boundary box of the cross.`,control:{type:`number`},table:{type:{summary:`number`},category:`General`}},width:{description:`Width of the cross in pixels.`,table:{type:{summary:`number | string`},category:`General`}},x:{description:`The x-coordinate of the vertical line of the cross in pixels.`,table:{type:{summary:`number | string`},category:`General`}},y:{description:`The y-coordinate of the horizontal line of the cross in pixels.`,table:{type:{summary:`number | string`},category:`General`}}}})))()}var d,f,p,m;function h(){return(h=n((()=>{d=a(t()),e(),s(),i(),u(),f={component:o,argTypes:l},p={render:a=>d.createElement(r,{width:`100%`,height:500},d.createElement(c,{width:500,height:300,margin:{top:5,right:30,left:20,bottom:5}},d.createElement(o,a))),args:{y:100,x:500,top:0,left:0,height:1e3,width:1e3,stroke:`#000`,fill:`none`,strokeDasharray:`3 3`,strokeWidth:10,strokeOpacity:.5}},m=[`API`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart width={500} height={300} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <Cross {...args} />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    y: 100,
    x: 500,
    top: 0,
    left: 0,
    height: 1000,
    width: 1000,
    stroke: '#000',
    fill: 'none',
    strokeDasharray: '3 3',
    strokeWidth: 10,
    strokeOpacity: 0.5
  }
}`,...p.parameters?.docs?.source}}}})))()}h();export{p as API,m as __namedExportsOrder,f as default};