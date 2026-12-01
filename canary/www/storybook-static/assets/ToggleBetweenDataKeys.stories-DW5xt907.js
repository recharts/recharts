import{r as p,R as t}from"./iframe-fUPHPeot.js";import{L as n}from"./LineChart-CMikU0F-.js";import{R as s}from"./zIndexSlice-Bi1HWF2m.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D4wRRQnZ.js";import{X as d}from"./XAxis-CgCwmujR.js";import{Y as y}from"./YAxis-BdeXQybb.js";import{L as u}from"./Legend-CZUza0xK.js";import{L as h}from"./Line-IEnXN_2S.js";import{T as g}from"./Tooltip-Cp0Lrk5s.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BUHp55FP.js";import"./resolveDefaultProps-sPBhyWt9.js";import"./get-CjriyByo.js";import"./axisSelectors-DbPpkJr0.js";import"./redux-toolkit.esm-DO9tceGH.js";import"./index-DRitE_qt.js";import"./index-Bd9nS5bv.js";import"./polarAxisSelectors-pEEiDLVH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Co9qAk6R.js";import"./index-CL5v_iE4.js";import"./index-DDBKdoaN.js";import"./renderedTicksSlice-oBBOTOqu.js";import"./index-BjlkrRZL.js";import"./fillDefinitions-BsA1pEt5.js";import"./CartesianChart-BMowLeJM.js";import"./chartDataContext-CPYW2B-s.js";import"./CategoricalChart-DogSfifR.js";import"./CartesianAxis-rA4WEJyA.js";import"./Layer-Beynr2jS.js";import"./Text-k2K_vs-Y.js";import"./ZIndexLayer-CYHksv_a.js";import"./Label-Z99l7L3p.js";import"./types-D3e4qLVX.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-DraJyb6l.js";import"./symbol-DORWFYgD.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BoROPyqY.js";import"./uniqBy-BJr0CR7Q.js";import"./iteratee-CwULUXbM.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-B27-jsNX.js";import"./Curve-wStQI3v_.js";import"./step-Ns7sMvUg.js";import"./useZoomAwareAnimation-sAqCjt1x.js";import"./dataEntryStyles-Borw-gth.js";import"./ActivePoints-ByPeX4zu.js";import"./Dot-C0aASPg4.js";import"./activeStyles-C9ZDH7nt.js";import"./useAnimationId-DM0bX0eL.js";import"./ErrorBarContext-D3fR4ZFu.js";import"./SetGraphicalItem-0nCAtPoo.js";import"./ActiveShapeUtils-CmmNMDeA.js";import"./useEffectiveDataKey-ir7EVmEx.js";import"./Cross-DFRjY9q7.js";import"./Rectangle-Bx6P20ED.js";import"./util-Dxo8gN5i.js";import"./Sector-MnF4cns1.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
