import{r as p,R as t}from"./iframe-DuMxf9BY.js";import{L as n}from"./LineChart-DQNfUMT3.js";import{R as s}from"./zIndexSlice-CtOIE1U8.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B53Y5jaz.js";import{X as d}from"./XAxis-BQEX7Eb-.js";import{Y as y}from"./YAxis-Btb3LKUr.js";import{L as u}from"./Legend-B3o1llpK.js";import{L as h}from"./Line-BJVvSo2y.js";import{T as g}from"./Tooltip-BDdh3oSG.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C5vdSHEx.js";import"./resolveDefaultProps-CK4iQddl.js";import"./get-CjriyByo.js";import"./axisSelectors-D5Ld9rmy.js";import"./redux-toolkit.esm-BPxyyJTz.js";import"./index-DzqZ1elj.js";import"./index-DywGz7TY.js";import"./polarAxisSelectors-DadAlXDW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-_P-Pys1I.js";import"./index-BEl0MBt4.js";import"./index-B5Ovd9Ki.js";import"./renderedTicksSlice-7usQayk8.js";import"./index-B7kVI2xe.js";import"./fillDefinitions-WYlMe_e0.js";import"./CartesianChart-CSyqtLKV.js";import"./chartDataContext-CeM8A8ww.js";import"./CategoricalChart-1FYAWTXq.js";import"./CartesianAxis-DybUcu3E.js";import"./Layer-D6B-iLdp.js";import"./Text-BVsc4lxU.js";import"./ZIndexLayer-vAyOg9EV.js";import"./Label-BugEkvzf.js";import"./types-DmtJJIng.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-9jsnh-Qa.js";import"./symbol-C3zVZtv7.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-CatmFEZM.js";import"./uniqBy-wDy1V_Vp.js";import"./iteratee-C5lS4Zpo.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-Cm8UvGEP.js";import"./Curve-DalYyCuj.js";import"./step-WbNxn5gT.js";import"./useZoomAwareAnimation-BNsRy4Lz.js";import"./dataEntryStyles-7WQm50HX.js";import"./ActivePoints-CRgsREGI.js";import"./Dot-DVBThuAR.js";import"./activeStyles-B2xcGa0r.js";import"./useAnimationId-BJ20lCOO.js";import"./ErrorBarContext-B49eFaYH.js";import"./SetGraphicalItem-CV0NODno.js";import"./ActiveShapeUtils-IhmV4lJT.js";import"./useEffectiveDataKey-CTrAJkQ-.js";import"./Cross-DVUCNnQ9.js";import"./Rectangle-R1hEJ9AX.js";import"./util-Dxo8gN5i.js";import"./Sector-CPg1aOHd.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,xt as __namedExportsOrder,wt as default};
