import{r as p,R as t}from"./iframe-CQCHoacD.js";import{L as n}from"./LineChart-BcCTBhG7.js";import{R as s}from"./zIndexSlice-C-r1f8hb.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BBzNZPfc.js";import{X as d}from"./XAxis-tZQbYXCz.js";import{Y as y}from"./YAxis-B59wVLux.js";import{L as u}from"./Legend-D2hOeaBl.js";import{L as h}from"./Line-BOKw9_s-.js";import{T as g}from"./Tooltip-Bt1t8RzX.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DElUt5IE.js";import"./resolveDefaultProps-DmoRpUpZ.js";import"./get-CjriyByo.js";import"./axisSelectors-D9k1x4sg.js";import"./redux-toolkit.esm-S8AQYZmv.js";import"./index-CW-gH5Wa.js";import"./index-DGDDvMP8.js";import"./polarAxisSelectors-B0AXIJ6u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D7Qfm4RK.js";import"./index-BUCsJgGW.js";import"./index-CdiV6UXg.js";import"./renderedTicksSlice-CXuMLIvN.js";import"./index-BeE2t3Yk.js";import"./fillDefinitions-DGdw97In.js";import"./CartesianChart-ZchmToXp.js";import"./chartDataContext-OOpMCpAM.js";import"./CategoricalChart-CvMlSYiB.js";import"./CartesianAxis-DnpZc3fA.js";import"./Layer-BcLgp8Sh.js";import"./Text-CdezWe5P.js";import"./ZIndexLayer-DVFmYNIi.js";import"./Label-FdL-laeu.js";import"./types-D4215Agn.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-Bj1yyiju.js";import"./symbol-G5Jil8xH.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-30e0f8E_.js";import"./uniqBy-BTfEjHQ1.js";import"./iteratee-BXC_CQWT.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-lWSY-45V.js";import"./Curve-1NQk-pox.js";import"./step-BRpXnKya.js";import"./useZoomAwareAnimation-LUavkYXb.js";import"./dataEntryStyles-DSZ9Z7ue.js";import"./ActivePoints-CIyyD-dw.js";import"./Dot-Ce6W6_qU.js";import"./activeStyles-C_e0Gb3b.js";import"./useAnimationId-DWBksYm2.js";import"./ErrorBarContext-BAjdtJ9R.js";import"./SetGraphicalItem-CIN6vzMJ.js";import"./ActiveShapeUtils-CQ-SPu-i.js";import"./useEffectiveDataKey-CUeWlh9m.js";import"./Cross-CWXZvqmV.js";import"./Rectangle-nRE1gYNA.js";import"./util-Dxo8gN5i.js";import"./Sector-DB5PuI-N.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
