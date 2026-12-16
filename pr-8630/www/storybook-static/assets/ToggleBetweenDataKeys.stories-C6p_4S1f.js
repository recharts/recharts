import{r as p,R as t}from"./iframe-1e11vV5p.js";import{L as m}from"./LineChart-nhCDxXnJ.js";import{R as s}from"./zIndexSlice-rFvo2E1D.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-5f7ZzrSQ.js";import{X as d}from"./XAxis-CkgvADIq.js";import{Y as y}from"./YAxis-xkatJP-4.js";import{L as u}from"./Legend-ChHG_y0s.js";import{L as h}from"./Line-Bd9WAw_v.js";import{T as g}from"./Tooltip-CSSMcn61.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-5jzDtKuj.js";import"./resolveDefaultProps-DI_R2EkP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DDN7KbDW.js";import"./redux-toolkit.esm-DEUH5P5M.js";import"./index-DNu5yY4L.js";import"./index-BYhYZVEo.js";import"./polarAxisSelectors-ii9KxPFT.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C0DASCQo.js";import"./index-1wzRIb0H.js";import"./renderedTicksSlice-BPP43T8m.js";import"./index-C2kbPmuE.js";import"./fillDefinitions-Blt02Q5D.js";import"./CartesianChart-9NFy5oYC.js";import"./chartDataContext-_YAR3VwK.js";import"./CategoricalChart-CkjIT04H.js";import"./CartesianAxis-CD2QUa3X.js";import"./tags-1ets24TJ.js";import"./Layer-BuT6GNDu.js";import"./Text-EI2abP9K.js";import"./ZIndexLayer-B4AtOBlt.js";import"./Label-GtNzAOhP.js";import"./types-C8rFaOri.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BaZe2wAK.js";import"./symbol-Bfx3ZmSU.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-JvCU-VcN.js";import"./Curve-FfxLL7BE.js";import"./step-wUaPeTjL.js";import"./useAnimationId-BM3_wscp.js";import"./dataEntryStyles-Co2BEJkW.js";import"./ActivePoints-DltCAZGo.js";import"./Dot-DVtiPxgY.js";import"./activeStyles-DTkgPncn.js";import"./ErrorBarContext-D43sYYVK.js";import"./SetGraphicalItem-DAv6DhE2.js";import"./ActiveShapeUtils-1mHfaY4z.js";import"./useEffectiveDataKey-DDOGJ3QC.js";import"./Cross-BatkSkvb.js";import"./Rectangle-KhVNXcDJ.js";import"./util-Dxo8gN5i.js";import"./Sector-D_oFB2bN.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
