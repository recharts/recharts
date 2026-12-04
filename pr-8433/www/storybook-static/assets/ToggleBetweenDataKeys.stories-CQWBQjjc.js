import{r as p,R as t}from"./iframe-_vWdhhdZ.js";import{L as n}from"./LineChart-DBY5cYUf.js";import{R as s}from"./zIndexSlice-vISoB9ZV.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CH1NueSj.js";import{X as d}from"./XAxis-Cm66gSiz.js";import{Y as y}from"./YAxis-CJSP005x.js";import{L as u}from"./Legend-BKKQpP6Y.js";import{L as h}from"./Line-Bv_tZMn8.js";import{T as g}from"./Tooltip-QoZKboBp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BI0sLHyp.js";import"./resolveDefaultProps-DMSFLxT2.js";import"./get-cmkoey9f.js";import"./axisSelectors-CUI3lld9.js";import"./redux-toolkit.esm-Du94eVF-.js";import"./index-D92F-wkQ.js";import"./index-Cs4a8RzT.js";import"./polarAxisSelectors-drBpGFwH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-UjbocUkm.js";import"./index-FzRPuqlk.js";import"./index-C3tR4S-D.js";import"./renderedTicksSlice-CyYueLvO.js";import"./index-D_xtcR2G.js";import"./fillDefinitions-DUYiNao8.js";import"./CartesianChart-CYXfaR9O.js";import"./chartDataContext-CNASIaEl.js";import"./CategoricalChart-B4Za4N1a.js";import"./CartesianAxis-CisFfu4Z.js";import"./Layer-DETHE3SN.js";import"./Text-DPHt1UX_.js";import"./ZIndexLayer-DhrYxn8U.js";import"./Label-CHa8f8_1.js";import"./types-BCLHk2vN.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-B2i8O9BB.js";import"./symbol-C4K4dYwS.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-DzsWkMvn.js";import"./uniqBy-CCMksIdQ.js";import"./iteratee-B0kBV2mW.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-DYemPX_N.js";import"./Curve-D6RkvBfz.js";import"./step-AIEaS2vG.js";import"./useZoomAwareAnimation-CMfnXQsI.js";import"./dataEntryStyles-BnNcd44N.js";import"./ActivePoints-D3UE0mDT.js";import"./Dot-CmUF4xz3.js";import"./activeStyles-Bmls3-gp.js";import"./useAnimationId-Cy6WiX1q.js";import"./ErrorBarContext-BI_Aq_zU.js";import"./SetGraphicalItem-BKYY-V5R.js";import"./ActiveShapeUtils-D6YqI1hu.js";import"./useEffectiveDataKey-BGBhUfOg.js";import"./Cross-DCUWLtsE.js";import"./Rectangle-Cauei_9Q.js";import"./util-Dxo8gN5i.js";import"./Sector-ClyekILA.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
