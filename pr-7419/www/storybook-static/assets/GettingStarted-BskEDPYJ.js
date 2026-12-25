import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{n as t,t as n}from"./Tooltip-CnN9ZTmu.js";import{n as r,t as i}from"./CartesianGrid-E0nOzpAV.js";import{n as a,t as o}from"./Line-CzFoFxGU.js";import{n as s,t as c}from"./XAxis-BmGrOiJu.js";import{n as l,t as u}from"./YAxis-CLiT4W1e.js";import{n as d,t as f}from"./LineChart-CfXxgbLf.js";import{n as p,r as m}from"./lib-C4LIjvmG.js";import{t as h}from"./jsx-runtime-BFdZsQg7.js";import{r as g,t as _}from"./Page-D0Qqgs0_.js";function v(e){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...m(),...e.components};return b.jsxs(b.Fragment,{children:[b.jsx(t.h1,{id:`getting-started`,children:`Getting started`}),`
`,b.jsx(t.h2,{id:`choose-the-type-of-chart-you-need`,children:`Choose the type of chart you need.`}),`
`,b.jsx(t.p,{children:`With the help of babel-plugin-recharts, we can import components we actually need, making the project smaller than otherwise.
Generate a simple chart by using plain javascript data (usually an array of objects).`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`const data = [{name: 'Page A', uv: 400, pv: 2400, amt: 2400}, ...];
`})}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { LineChart, Line } from 'recharts';
const renderLineChart = (
  <LineChart width={400} height={400} data={data}>
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
  </LineChart>
);
`})}),`
`,b.jsx(f,{width:400,height:400,data:g,children:b.jsx(o,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`})}),`
`,b.jsx(t.h2,{id:`add-components-that-you-want-to-be-drawn`,children:`Add components that you want to be drawn`}),`
`,b.jsx(t.p,{children:`LineChart can have XAxis, YAxis, Legend, CartesianGrid and so on.`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { LineChart, Line, CartesianGrid, XAxis, YAxis } from 'recharts';
const renderLineChart = (
  <LineChart width={600} height={300} data={data}>
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    <CartesianGrid stroke="#ccc" />
    <XAxis dataKey="name" />
    <YAxis />
  </LineChart>
);
`})}),`
`,b.jsxs(f,{width:600,height:300,data:g,children:[b.jsx(o,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`}),b.jsx(i,{stroke:`#ccc`}),b.jsx(c,{dataKey:`name`}),b.jsx(u,{})]}),`
`,b.jsx(t.h2,{id:`adjust-the-props-of-some-components`,children:`Adjust the props of some components`}),`
`,b.jsx(t.p,{children:`For example, margin-right should be bigger in order to display the right-most x-axis label and the stroke style of the cartesian grid can be dashed for better readability.`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { LineChart, Line, CartesianGrid, XAxis, YAxis } from 'recharts';
const renderLineChart = (
  <LineChart width={600} height={300} data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
    <XAxis dataKey="name" />
    <YAxis />
  </LineChart>
);
`})}),`
`,b.jsxs(f,{width:600,height:300,data:g,margin:{top:5,right:20,bottom:5,left:0},children:[b.jsx(o,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`}),b.jsx(i,{stroke:`#ccc`,strokeDasharray:`5 5`}),b.jsx(c,{dataKey:`name`}),b.jsx(u,{})]}),`
`,b.jsx(t.h2,{id:`add-interactions`,children:`Add interactions`}),`
`,b.jsx(t.p,{children:`We can easily drop-in a Tooltip component and have rich hovering tooltip functionality.`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';
const renderLineChart = (
  <LineChart width={600} height={300} data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
    <XAxis dataKey="name" />
    <YAxis />
    <Tooltip />
  </LineChart>
);
`})}),`
`,b.jsxs(f,{width:600,height:300,data:g,margin:{top:5,right:20,bottom:5,left:0},children:[b.jsx(o,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`}),b.jsx(i,{stroke:`#ccc`,strokeDasharray:`5 5`}),b.jsx(c,{dataKey:`name`}),b.jsx(u,{}),b.jsx(n,{})]}),`
`,b.jsx(t.h2,{id:`customize-your-components`,children:`Customize your components`}),`
`,b.jsx(t.p,{children:`For example, you can edit your x-axis label very easily by passing in a custom axis tick render function. You can do similar things with other graphs as well, such as custom shapes for bar charts and much more!`}),`
`,b.jsx(t.pre,{children:b.jsx(t.code,{className:`language-tsx`,children:`import React, { PureComponent } from 'react';
import { LineChart, Line, CartesianGrid, XAxis, YAxis, Tooltip } from 'recharts';

const CustomizedAxisTick = (...args) => {
  const { x, y, stroke, payload } = args[0];
  return (
    <g transform={\`translate(\${x},\${y})\`}>
      <text x={0} y={0} dy={16} textAnchor="end" fill="#666" transform="rotate(-35)">
        {payload.value}
      </text>
    </g>
  );
};

const renderLineChart = (
  <LineChart width={600} height={300} data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
    <Line type="monotone" dataKey="uv" stroke="#8884d8" />
    <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
    <XAxis dataKey="name" tick={<CustomizedAxisTick />} />
    <YAxis />
    <Tooltip />
  </LineChart>
);
`})}),`
`,`
`,b.jsxs(f,{width:600,height:300,data:g,margin:{top:5,right:20,bottom:20,left:0},children:[b.jsx(o,{type:`monotone`,dataKey:`uv`,stroke:`#8884d8`}),b.jsx(i,{stroke:`#ccc`,strokeDasharray:`5 5`}),b.jsx(c,{dataKey:`name`,tick:b.jsx(x,{})}),b.jsx(u,{}),b.jsx(n,{})]})]})}function y(e={}){let{wrapper:t}={...m(),...e.components};return t?b.jsx(t,{...e,children:b.jsx(v,{...e})}):v(e)}var b,x;function S(){return(S=e((()=>{b=h(),p(),_(),d(),a(),r(),s(),l(),t(),x=(...e)=>{let{x:t,y:n,stroke:r,payload:i}=e[0];return b.jsx(`g`,{transform:`translate(${t},${n})`,children:b.jsx(`text`,{x:0,y:0,dy:16,textAnchor:`end`,fill:`#666`,transform:`rotate(-35)`,children:i.value})})}})))()}S();export{x as CustomizedAxisTick,y as default};