import{a,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-Bm3BSw0t.js";import{n as e,t as o}from"./Legend-B6dYoByx.js";import{n as s,t as c}from"./Tooltip-2bjvc4H_.js";import{n as l,t as u}from"./Brush-Z_TrRHvT.js";import{n as d,t as f}from"./ReferenceLine-DgVg3llV.js";import{n as p,t as m}from"./CartesianGrid-CiDPVEDM.js";import{n as h,t as g}from"./Line-DnYK2kDr.js";import{n as _,t as v}from"./XAxis-CANJY_Q2.js";import{n as y,t as b}from"./YAxis-0r-0YOTG.js";import{n as x,t as S}from"./LineChart-BwVE4ZRU.js";import{n as C,t as w}from"./ComposedChart-CzCHVd2z.js";import{r,t as E}from"./Page-C-AoOFnq.js";var D,O,k,T,i,M;function N(){return(N=n((()=>{D=a(t()),C(),j(),h(),l(),p(),e(),x(),d(),s(),_(),y(),E(),O={component:u},k={render:a=>{let[n,t]=D.useState(2),[j,e]=D.useState(5);return D.createElement(D.Fragment,null,D.createElement(A,{width:`100%`,height:400},D.createElement(w,{data:r},D.createElement(g,{dataKey:`uv`,isAnimationActive:!1}),D.createElement(u,{startIndex:n,endIndex:j,onChange:a=>{e(a.endIndex),t(a.startIndex)},alwaysShowText:!0}))),D.createElement(`input`,{type:`number`,"aria-label":`startIndex`,value:n,onChange:a=>{let n=Number(a.target.value);Number.isInteger(n)&&t(n)}}),D.createElement(`input`,{"aria-label":`endIndex`,value:j,onChange:a=>{let n=Number(a.target.value);Number.isInteger(n)&&e(n)}}))}},T={render:a=>D.createElement(w,{width:600,height:300,data:r,margin:{top:0,right:0,left:0,bottom:0}},D.createElement(v,{dataKey:`name`}),D.createElement(b,null),D.createElement(m,{strokeDasharray:`3 3`}),D.createElement(o,null),D.createElement(g,{type:`monotone`,dataKey:`pv`,stroke:`#8884d8`,activeDot:{r:8}}),D.createElement(g,{type:`monotone`,dataKey:`uv`,stroke:`#82ca9d`}),D.createElement(f,{stroke:`red`,strokeOpacity:`red`,strokeWidth:3,strokeLinecap:`round`,y:1e3}),D.createElement(u,{dataKey:`name`},D.createElement(S,null,D.createElement(f,{key:`test`,stroke:`red`,strokeOpacity:`red`,strokeWidth:3,strokeLinecap:`round`,y:1e3}),D.createElement(m,{strokeDasharray:`1 1`,verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),D.createElement(g,{type:`monotone`,dataKey:`pv`,stroke:`#8884d8`,activeDot:{r:8}}),D.createElement(g,{type:`monotone`,dataKey:`uv`,stroke:`#82ca9d`}))),D.createElement(c,null))},i={render:a=>D.createElement(w,{width:600,height:300,data:r},D.createElement(u,null,D.createElement(S,null,D.createElement(f,{key:`test`,stroke:`red`,strokeOpacity:`red`,strokeWidth:3,strokeLinecap:`round`,y:1e3}),D.createElement(m,{strokeDasharray:`1 1`,verticalPoints:[10,20,30],horizontalPoints:[10,20,30]}),D.createElement(g,{type:`monotone`,dataKey:`pv`,stroke:`#8884d8`,activeDot:{r:8}}),D.createElement(g,{type:`monotone`,dataKey:`uv`,stroke:`#82ca9d`}))))},M=[`ControlledBrush`,`PanoramicBrush`,`NoChartBrush`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: (_args: Args) => {
    const [startIndex, setStartIndex] = useState<number | undefined>(2);
    const [endIndex, setEndIndex] = useState<number | undefined>(5);
    return <>
        <ResponsiveContainer width="100%" height={400}>
          <ComposedChart data={pageData}>
            <Line dataKey="uv" isAnimationActive={false} />

            <Brush startIndex={startIndex} endIndex={endIndex} onChange={e => {
            setEndIndex(e.endIndex);
            setStartIndex(e.startIndex);
          }} alwaysShowText />
          </ComposedChart>
        </ResponsiveContainer>
        <input type="number" aria-label="startIndex" value={startIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setStartIndex(num);
      }} />
        <input aria-label="endIndex" value={endIndex} onChange={evt => {
        const num = Number(evt.target.value);
        if (Number.isInteger(num)) setEndIndex(num);
      }} />
      </>;
  }
}`,...k.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData} margin={{
      top: 0,
      right: 0,
      left: 0,
      bottom: 0
    }}>
        <XAxis dataKey="name" />
        <YAxis />
        <CartesianGrid strokeDasharray="3 3" />
        <Legend />
        <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
        r: 8
      }} />
        <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
        <ReferenceLine stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
        <Brush dataKey="name">
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
        <Tooltip />
      </ComposedChart>;
  }
}`,...T.parameters?.docs?.source}}},i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: (_args: Args) => {
    return <ComposedChart width={600} height={300} data={pageData}>
        <Brush>
          <LineChart>
            <ReferenceLine key="test" stroke="red" strokeOpacity="red" strokeWidth={3} strokeLinecap="round" y={1000} />
            <CartesianGrid strokeDasharray="1 1" verticalPoints={[10, 20, 30]} horizontalPoints={[10, 20, 30]} />
            <Line type="monotone" dataKey="pv" stroke="#8884d8" activeDot={{
            r: 8
          }} />
            <Line type="monotone" dataKey="uv" stroke="#82ca9d" />
          </LineChart>
        </Brush>
      </ComposedChart>;
  }
}`,...i.parameters?.docs?.source}}}})))()}N();export{k as ControlledBrush,i as NoChartBrush,T as PanoramicBrush,M as __namedExportsOrder,O as default};