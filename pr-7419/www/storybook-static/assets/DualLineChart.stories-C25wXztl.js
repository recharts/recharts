import{a as e,n}from"./rolldown-runtime-Dxh6kD9_.js";import{t}from"./react-B-9xuW-m.js";import{A,j}from"./zIndexSlice-D8mr-6Ij.js";import{it as a,nt as o}from"./RechartsWrapper-CE2eZ41G.js";import{n as s,t as c}from"./Legend-C3zZ-wEP.js";import{Tt as l}from"./axisSelectors-dKdXQs61.js";import{n as u,t as d}from"./Tooltip-DXTbGFIm.js";import{v}from"./diverging-CdhPEqox.js";import{n as p,t as m}from"./ReferenceDot-DEQwK2zS.js";import{n as h,t as g}from"./CartesianGrid-C2-02bDO.js";import{n as _,t as f}from"./Line-B5BZ7Egk.js";import{n as y,t as b}from"./XAxis-B5qITNmE.js";import{n as x,t as S}from"./YAxis-4xUMCS3q.js";import{n as C,t as w}from"./LineChart-oj3mAtXO.js";function T({dataKey:e,fill:n}){let t=a(),A=t===null?null:R(F,Number(t),e);return A==null||A[e]==null?null:E.createElement(m,{x:A.x,y:A[e],r:6,fill:n,stroke:`white`})}var E,D,O,k,r,i,M,N,P,F,I,L,R,z,B;function V(){return(V=n((()=>{E=e(t()),l(),h(),s(),_(),C(),p(),j(),u(),y(),x(),o(),D={component:w,docs:{autodocs:!1}},O=[{x:`2022-12-22`,y:19.4},{x:`2023-01-02`,y:28.1},{x:`2023-01-10`,y:27.3},{x:`2023-01-16`,y:30.5},{x:`2023-01-23`,y:28},{x:`2023-01-31`,y:29.3},{x:`2023-02-08`,y:33.2},{x:`2023-02-13`,y:37.3},{x:`2023-02-21`,y:38.3},{x:`2023-03-10`,y:40}],k=[{x:`2023-01-05`,y:22},{x:`2023-01-10`,y:24.9},{x:`2023-01-18`,y:27.8},{x:`2023-01-24`,y:31.9},{x:`2023-02-03`,y:32.2},{x:`2023-02-07`,y:31.6},{x:`2023-02-09`,y:36.6},{x:`2023-02-17`,y:33.8},{x:`2023-02-24`,y:37.3},{x:`2023-03-06`,y:45},{x:`2023-03-13`,y:45.6},{x:`2023-03-16`,y:44.5}],r=e=>new Date(e).getTime(),i=(e,n)=>{let t=new Map;return e.forEach(e=>{let n=r(e.x).valueOf();t.has(n)||t.set(n,{x:n}),t.get(n).y1=e.y}),n.forEach(e=>{let n=r(e.x).valueOf();t.has(n)||t.set(n,{x:n}),t.get(n).y2=e.y}),Array.from(t.values()).sort((e,n)=>e.x-n.x)},M=e=>new Date(e).toLocaleString(`en-US`,{month:`short`}),N=e=>new Date(e).getTime(),P=e=>{if(!e.length)return{};let n=e.map(N),t=Math.max(...n),A=Math.min(...n),j=v().domain([A,t]).nice(),a=j.ticks(5).map(e=>e.valueOf());return{domain:j.domain().map(e=>e.valueOf()),scale:j,type:`number`,ticks:a,tickFormatter:M}},F=i(O,k),I=new Set([...O.map(e=>`${e.x}T00:00:00.000Z`),...k.map(e=>`${e.x}T00:00:00.000Z`)]),L=Array.from(I),R=(e,n,t)=>{let A=null,j=1/0;return e.forEach(e=>{if(e[t]!==void 0){let t=Math.abs(e.x-n);t<j&&(j=t,A=e)}}),A},z={render:()=>E.createElement(A,{width:`100%`,height:400},E.createElement(w,{width:500,height:300,data:F,margin:{top:20,right:30,left:20,bottom:20}},E.createElement(g,{strokeDasharray:`2 5`}),E.createElement(b,{axisLine:!1,stroke:`#333`,dataKey:`x`,fontSize:12,dy:10,tickLine:!1,...P(L)}),E.createElement(S,null),E.createElement(c,null),E.createElement(f,{type:`monotone`,dataKey:`y1`,stroke:`red`,dot:!0,name:`Series 1`,connectNulls:!0,activeDot:!1}),E.createElement(f,{type:`monotone`,dataKey:`y2`,stroke:`blue`,name:`Series 2`,connectNulls:!0,activeDot:!1,dot:!0}),E.createElement(T,{dataKey:`y1`,fill:`red`}),E.createElement(T,{dataKey:`y2`,fill:`blue`}),E.createElement(d,null)))},B=[`DualLineChart`],z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={400}>
        <LineChart width={500} height={300} data={mergedGraphData} margin={{
        top: 20,
        right: 30,
        left: 20,
        bottom: 20
      }}>
          <CartesianGrid strokeDasharray="2 5" />
          <XAxis axisLine={false} stroke="#333" dataKey="x" fontSize={12} dy={10} tickLine={false} {...getXAxisArgsForTimeBasedGraph(allDates)} />
          <YAxis />
          <Legend />
          {/* Main line for Series 1 */}
          <Line type="monotone" dataKey="y1" stroke="red" dot name="Series 1" connectNulls activeDot={false} />
          {/* Main line for Series 2 */}
          <Line type="monotone" dataKey="y2" stroke="blue" name="Series 2" connectNulls activeDot={false} dot />
          {/* Draw extra active dot for Series 1 */}
          <JointActiveDot dataKey="y1" fill="red" />
          {/* Draw extra active dot for Series 2 */}
          <JointActiveDot dataKey="y2" fill="blue" />
          <Tooltip />
        </LineChart>
      </ResponsiveContainer>;
  }
}`,...z.parameters?.docs?.source}}}})))()}V();export{z as DualLineChart,B as __namedExportsOrder,D as default};