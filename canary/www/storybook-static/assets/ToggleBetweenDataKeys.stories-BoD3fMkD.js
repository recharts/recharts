import{r as p,R as t}from"./iframe-Bzy1R4Mh.js";import{L as n}from"./LineChart-7-m_fwSM.js";import{R as s}from"./zIndexSlice-C4QPC27d.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-ceNpZHOY.js";import{X as d}from"./XAxis-BXDQCwlg.js";import{Y as y}from"./YAxis-CpMHbikW.js";import{L as u}from"./Legend-fMbgxgwJ.js";import{L as h}from"./Line-Dgfq2-tp.js";import{T as g}from"./Tooltip-CXQuPLlk.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CbUFGcji.js";import"./resolveDefaultProps-DOpdEupb.js";import"./get-cmkoey9f.js";import"./axisSelectors-DG2-qV7n.js";import"./redux-toolkit.esm-DEiypeKc.js";import"./index-CHYKbdsd.js";import"./index-DmsG4qNt.js";import"./polarAxisSelectors-CV12QELh.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3o20Fs7.js";import"./index-DFOT62MM.js";import"./index-WDYe1ndX.js";import"./renderedTicksSlice-BLrW7pAj.js";import"./index-CUOTM-ni.js";import"./fillDefinitions-CHIurma4.js";import"./CartesianChart-C2EVcsr3.js";import"./chartDataContext-BK_ClWNx.js";import"./CategoricalChart-Bxy3FbCY.js";import"./CartesianAxis-CoBcgkgU.js";import"./Layer-BpmlSBDD.js";import"./Text-BMTq53UQ.js";import"./ZIndexLayer-wz74Nf0i.js";import"./Label-kKpb4Fte.js";import"./types-W-9cEL2s.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-CB_9kVvH.js";import"./symbol-CGVXWr22.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-YDu0XlnK.js";import"./uniqBy-doXxN27J.js";import"./iteratee-D-4cmkow.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-CVnF6rC3.js";import"./Curve-Dw2nU5fn.js";import"./step-CNJ65p-f.js";import"./useZoomAwareAnimation-BpxSHT1o.js";import"./dataEntryStyles-CtrsEq_1.js";import"./ActivePoints-DBe1kSjD.js";import"./Dot-CymwkyqV.js";import"./activeStyles-DrXJZYoa.js";import"./useAnimationId-DPO7VrZV.js";import"./ErrorBarContext-Ceegd3QO.js";import"./SetGraphicalItem-ccTuiv5e.js";import"./ActiveShapeUtils-BtJkpRZv.js";import"./useEffectiveDataKey-BkgpALG7.js";import"./Cross-go01LItL.js";import"./Rectangle-Bk4SPnGN.js";import"./util-Dxo8gN5i.js";import"./Sector-DxB0YGT-.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
