import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A as y,j as i}from"./zIndexSlice-Dai-XJdE.js";import{n as e,t as o}from"./Legend-DYhjwkXx.js";import{n as s,t as c}from"./Tooltip--Obfbny1.js";import{n as l,t as u}from"./CartesianGrid-BhP-akBb.js";import{n as d,t as f}from"./Line-hl4EPgv4.js";import{n as p,t as m}from"./XAxis-D6N-L2CK.js";import{n as h,t as g}from"./YAxis-0R5m2stv.js";import{n as _,t as v}from"./LineChart-BYVg9OeD.js";import{r,t as b}from"./Page-C-AoOFnq.js";var x,S,C,w;function T(){return(T=n((()=>{x=a(t()),b(),l(),e(),d(),_(),i(),s(),p(),h(),S={component:v,docs:{autodocs:!1}},C={render:()=>{let[a,n]=x.useState(`pv`);return x.createElement(x.Fragment,null,x.createElement(`button`,{type:`button`,onClick:()=>{n(a===`pv`?`uv`:`pv`)}},`Change Data Key`),x.createElement(y,{width:`100%`,height:`100%`},x.createElement(v,{width:500,height:400,data:r},x.createElement(u,{strokeDasharray:`3 3`}),x.createElement(m,{dataKey:`name`}),x.createElement(g,null),x.createElement(o,null),x.createElement(f,{type:`monotone`,dataKey:a,stroke:`#8884d8`,activeDot:{r:8}}),x.createElement(c,null))))}},w=[`ToggleBetweenDataKeys`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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