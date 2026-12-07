import{r as p,R as t}from"./iframe-BKG3IGmU.js";import{L as n}from"./LineChart-BkBCUO5m.js";import{R as s}from"./zIndexSlice-muxjTWyS.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-pJrSeiLM.js";import{X as d}from"./XAxis-B5HdvtZu.js";import{Y as y}from"./YAxis-b_5vIx0u.js";import{L as u}from"./Legend-DkRvAfRR.js";import{L as h}from"./Line-CsoZOPXY.js";import{T as g}from"./Tooltip-DTA6_fjh.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DqXjjjN8.js";import"./resolveDefaultProps-BznPM1yS.js";import"./get-cmkoey9f.js";import"./axisSelectors-BeP6d98G.js";import"./redux-toolkit.esm-D4Tky7bp.js";import"./index-D6RSzI5B.js";import"./index-BO7VjlVB.js";import"./polarAxisSelectors-BbIzVJ1B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Bf5_EXdR.js";import"./index-8qcrPpx6.js";import"./index-Da34f8Un.js";import"./renderedTicksSlice-lbS77qPA.js";import"./index-yE-Zlu3u.js";import"./fillDefinitions-ClzbvhSb.js";import"./CartesianChart-B5veG1C9.js";import"./chartDataContext-B25Hmun2.js";import"./CategoricalChart-CGuFzncm.js";import"./CartesianAxis-DNcVDmK5.js";import"./Layer-DHuwBt0R.js";import"./Text-OP8d_JFQ.js";import"./ZIndexLayer-Cp4ldQ6c.js";import"./Label-DCIHdWzd.js";import"./types-D1dKzUUc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-Dlh_U96u.js";import"./symbol-DNQdEbb8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BH5lqBZ4.js";import"./uniqBy-855hGMhE.js";import"./iteratee-CBdsj_KZ.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-FbYoG_gT.js";import"./Curve-C223YdvJ.js";import"./step-BItUdPqc.js";import"./useZoomAwareAnimation-KLP_awzS.js";import"./dataEntryStyles-DHIXxxSg.js";import"./ActivePoints-B-uEi1GV.js";import"./Dot-SaXKAthB.js";import"./activeStyles-CtmJXYl3.js";import"./useAnimationId-4l8SdTTY.js";import"./ErrorBarContext-CZfbLzd7.js";import"./SetGraphicalItem-g67iWw6S.js";import"./ActiveShapeUtils-OI8AIqOn.js";import"./useEffectiveDataKey-CM29YBRL.js";import"./Cross-FpMPvGKB.js";import"./Rectangle-BnzB9Gfe.js";import"./util-Dxo8gN5i.js";import"./Sector-XKWgSODz.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
