import{r as p,R as t}from"./iframe-DOiK2aPI.js";import{L as n}from"./LineChart-B9xqavE7.js";import{R as s}from"./zIndexSlice-By14QTQN.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-SKGTVnNM.js";import{X as d}from"./XAxis-__zCfcwC.js";import{Y as y}from"./YAxis-BWHAxRmf.js";import{L as u}from"./Legend-BgMRC5F0.js";import{L as h}from"./Line-CHk_D8F1.js";import{T as g}from"./Tooltip-B7hi6zgm.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CXmxJ01Y.js";import"./resolveDefaultProps-puZZcn8z.js";import"./get-cmkoey9f.js";import"./axisSelectors-VDqjMCQk.js";import"./redux-toolkit.esm-BkNLaEqt.js";import"./index-a6zC5OwM.js";import"./index-VwKEcnBk.js";import"./polarAxisSelectors-BWCQx1Pb.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-NPX7j2Zh.js";import"./index-qnKRFQGB.js";import"./index-CDBP0q5u.js";import"./renderedTicksSlice-Cy7BrhpN.js";import"./index-BkEDgzZL.js";import"./fillDefinitions-NOYTCYdM.js";import"./CartesianChart-CDA2w9kd.js";import"./chartDataContext-PiLdeGcB.js";import"./CategoricalChart-DV2liegb.js";import"./CartesianAxis-CPqN59iq.js";import"./Layer-D3q8lgri.js";import"./Text-DHER5hyi.js";import"./ZIndexLayer-DGfPxYSf.js";import"./Label-BkSLrTd_.js";import"./types-DOOZrly5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-B4W48Arf.js";import"./symbol-CWfKnGqX.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BCX9Id8X.js";import"./uniqBy-BPTspjdx.js";import"./iteratee-BH4SDbTT.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BwaRAqvL.js";import"./Curve-DE7tAGs_.js";import"./step-pgFilF3a.js";import"./useZoomAwareAnimation-D6Z0PDVN.js";import"./dataEntryStyles-VMmwkDtE.js";import"./ActivePoints-CnTxrG9E.js";import"./Dot-DBpwOLYv.js";import"./activeStyles-DC46qW-Y.js";import"./useAnimationId-CIshetnU.js";import"./ErrorBarContext-C4KTs_yR.js";import"./SetGraphicalItem-CCm3jmNd.js";import"./ActiveShapeUtils-DXoSsRld.js";import"./useEffectiveDataKey-CTi6BF4v.js";import"./Cross-BvRI1Zzo.js";import"./Rectangle-BAOgLDK1.js";import"./util-Dxo8gN5i.js";import"./Sector-CrCeZT60.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
