import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{t as n}from"./react-Cy3i2hGB.js";import{A as r,j as i}from"./zIndexSlice-CJbRlVJ1.js";import{n as a,t as o}from"./Legend-BnTkmP0V.js";import{n as s,t as c}from"./Tooltip-CDTx4W1P.js";import{n as l,t as u}from"./CartesianGrid-DSaogkQt.js";import{n as d,t as f}from"./Line-L467BfKw.js";import{n as p,t as m}from"./XAxis-Cx-Upl3Z.js";import{n as h,t as g}from"./YAxis-D1QbGgk1.js";import{n as _,t as v}from"./LineChart-Cmp9unZT.js";import{r as y,t as b}from"./Page-D0Qqgs0_.js";var x,S,C,w;function T(){return(T=t((()=>{x=e(n()),b(),l(),a(),d(),_(),i(),s(),p(),h(),S={component:v,docs:{autodocs:!1}},C={render:()=>{let[e,t]=(0,x.useState)(`pv`);return x.createElement(x.Fragment,null,x.createElement(`button`,{type:`button`,onClick:()=>{t(e===`pv`?`uv`:`pv`)}},`Change Data Key`),x.createElement(r,{width:`100%`,height:`100%`},x.createElement(v,{width:500,height:400,data:y},x.createElement(u,{strokeDasharray:`3 3`}),x.createElement(m,{dataKey:`name`}),x.createElement(g,null),x.createElement(o,null),x.createElement(f,{type:`monotone`,dataKey:e,stroke:`#8884d8`,activeDot:{r:8}}),x.createElement(c,null))))}},w=[`ToggleBetweenDataKeys`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [dataKey, setDataKey] = useState('pv');
    return <>
        <button type="button" onClick={() => {
        if (dataKey === 'pv') {
          setDataKey('uv');
        } else {
          setDataKey('pv');
        }
      }}>
          Change Data Key
        </button>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart width={500} height={400} data={pageData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Legend />
            <Line type="monotone" dataKey={dataKey} stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Tooltip />
          </LineChart>
        </ResponsiveContainer>
      </>;
  }
}`,...C.parameters?.docs?.source}}}})))()}T();export{C as ToggleBetweenDataKeys,w as __namedExportsOrder,S as default};