import{r as p,R as t}from"./iframe-BOQ4TPPn.js";import{L as n}from"./LineChart-aoIAcSr7.js";import{R as s}from"./zIndexSlice-BTa5LeHk.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D81psj_4.js";import{X as d}from"./XAxis-CGSzTTtO.js";import{Y as y}from"./YAxis-DFNOkMwb.js";import{L as u}from"./Legend-Bz5Rae_w.js";import{L as h}from"./Line-Dx7rbyon.js";import{T as g}from"./Tooltip-CbZP54z0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D-zyLTwy.js";import"./resolveDefaultProps-DUBwQStk.js";import"./get-cmkoey9f.js";import"./axisSelectors-nnGwhWra.js";import"./redux-toolkit.esm-BjkwW_iT.js";import"./index-Bzyb_NHg.js";import"./index-BrEPFNzL.js";import"./polarAxisSelectors-6r38Ws7A.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WBXXbIn7.js";import"./index-DEeDddOa.js";import"./index-BAyqBD0R.js";import"./renderedTicksSlice-Bz85f47y.js";import"./index-Cc2LeP19.js";import"./fillDefinitions-0CZ5pJHy.js";import"./CartesianChart-B_jRyQVD.js";import"./chartDataContext-DJEvXhDS.js";import"./CategoricalChart-BnjRqHud.js";import"./CartesianAxis-BHotDXJL.js";import"./Layer-JDHvRsHA.js";import"./Text-G7hz2re4.js";import"./ZIndexLayer-srvUwcH0.js";import"./Label-Ck8stOM6.js";import"./types-BLm7htka.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-D97IrPCq.js";import"./symbol-IQWT26E8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BASfHyHM.js";import"./uniqBy-B1WFxggm.js";import"./iteratee-BuGllaNP.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-4nd-Z2td.js";import"./Curve-CYPirR0z.js";import"./step-yhVUcxTD.js";import"./useZoomAwareAnimation-DVEVFpEb.js";import"./dataEntryStyles-Bq0CGuel.js";import"./ActivePoints-k3Jt7pc6.js";import"./Dot-BJc3hKeT.js";import"./activeStyles-iQSuByAb.js";import"./useAnimationId-CoUkvj67.js";import"./ErrorBarContext-BKBLU3lK.js";import"./SetGraphicalItem-BZDS-5ZE.js";import"./ActiveShapeUtils-BxPwYRdg.js";import"./useEffectiveDataKey-1POVgpGG.js";import"./Cross-Dah50jZ9.js";import"./Rectangle-JfDamb53.js";import"./util-Dxo8gN5i.js";import"./Sector-D5j-rskG.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
