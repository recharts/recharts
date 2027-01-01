import{r as p,R as t}from"./iframe-szo8iWiu.js";import{L as n}from"./LineChart-BVCh1kNQ.js";import{R as s}from"./zIndexSlice-D68Rm5K2.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CFPSUlsD.js";import{X as d}from"./XAxis-s9Z9qfBN.js";import{Y as y}from"./YAxis-BFLmruOn.js";import{L as u}from"./Legend-B3PV9YyV.js";import{L as h}from"./Line-DDpLnZSt.js";import{T as g}from"./Tooltip-CSGS7AoR.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bln7Vcgn.js";import"./resolveDefaultProps-C72q_1Pc.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cs9Hl2gg.js";import"./redux-toolkit.esm-0Wg9nWPZ.js";import"./index-BLRPsrqJ.js";import"./index-uo-cacWz.js";import"./viewport-CvRhHQ9Q.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-DmwDcjxx.js";import"./index-CKCvb27o.js";import"./renderedTicksSlice-DudbI6FC.js";import"./index-BzNCdnFs.js";import"./fillDefinitions-GoLA9UzV.js";import"./CartesianChart-BIzRN9eB.js";import"./chartDataContext-4OXSMqPl.js";import"./CategoricalChart-CWnDII1r.js";import"./getTicks-D7VfjnId.js";import"./Text-BWtZ4f4D.js";import"./ZIndexLayer-CaX-YGj2.js";import"./CartesianAxis-zIfqkTrz.js";import"./tags-1ets24TJ.js";import"./Layer-mIhGLQCx.js";import"./Label-BA0ywvyG.js";import"./types-Do1RemAU.js";import"./zoomAnimationRegistry-Dq5BJzTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BKyFmiDy.js";import"./symbol-D7tdgNBf.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-BkHAZoyA.js";import"./step-Cd7zEN-7.js";import"./useAnimationId-CZ1Z_3aC.js";import"./dataEntryStyles-C1melq9y.js";import"./ActivePoints-PIlvW8qG.js";import"./Dot-ZBH063rb.js";import"./activeStyles-CYy_R9Kv.js";import"./ErrorBarContext-BH5aeO7R.js";import"./SetGraphicalItem-D0-qqwYx.js";import"./useIsDotOffScreen-2A9uD7Rw.js";import"./ActiveShapeUtils-CsvrZRDg.js";import"./useEffectiveDataKey-BsRSUtUh.js";import"./Cross-DiGAdKXI.js";import"./Rectangle-BjHpr8zm.js";import"./util-Dxo8gN5i.js";import"./Sector-DUpvKoJq.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
