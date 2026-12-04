import{r as p,R as t}from"./iframe-DGK7ftz0.js";import{L as n}from"./LineChart-6dlrV9wO.js";import{R as s}from"./zIndexSlice-Dz-dPokz.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DjJwliSg.js";import{X as d}from"./XAxis-CmRF6NLt.js";import{Y as y}from"./YAxis-lzmryVHz.js";import{L as u}from"./Legend-D3F03W60.js";import{L as h}from"./Line-DyQM1lt-.js";import{T as g}from"./Tooltip-Cuv1z1eY.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-1Ukjj6JU.js";import"./resolveDefaultProps-akUUVTvU.js";import"./get-cmkoey9f.js";import"./axisSelectors-CV1muoOR.js";import"./redux-toolkit.esm-U3D2IsDH.js";import"./index-EgHmP0q7.js";import"./index-DYMfj0qp.js";import"./polarAxisSelectors-C0m5MCF0.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-D3eHVvZ2.js";import"./index-C08Q30EB.js";import"./index-BNAwBu-h.js";import"./renderedTicksSlice-DPxUqE76.js";import"./index-P1d4iAqI.js";import"./fillDefinitions-DRPWsASc.js";import"./CartesianChart-ChAtQvw0.js";import"./chartDataContext-DgMb0i64.js";import"./CategoricalChart-3YRg5HVM.js";import"./CartesianAxis-Bf7Npq0d.js";import"./Layer-DHy9Vh_A.js";import"./Text-1Cmp6WqQ.js";import"./ZIndexLayer-ChM1w7wV.js";import"./Label-DFnkEgTG.js";import"./types-CrvBZoi4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DDPDyP9r.js";import"./symbol-DUcwY-Cz.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-BVhenc7R.js";import"./uniqBy-D2VTcnON.js";import"./iteratee-BR2GuT-t.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-Bq4G9SOq.js";import"./Curve-DbXw_t77.js";import"./step-uvsIV_DB.js";import"./useZoomAwareAnimation-CsMiRqeQ.js";import"./dataEntryStyles-lEAS4YlU.js";import"./ActivePoints-BHpdG5ep.js";import"./Dot-f0WKIG3t.js";import"./activeStyles-DwwCuQt3.js";import"./useAnimationId-anWuNFrB.js";import"./ErrorBarContext-DCsxjvAN.js";import"./SetGraphicalItem-a3pbySYW.js";import"./ActiveShapeUtils-B8_13Bcq.js";import"./useEffectiveDataKey-D7uJ8kcO.js";import"./Cross-CpfZbvDS.js";import"./Rectangle-Bfd14Ynl.js";import"./util-Dxo8gN5i.js";import"./Sector-CL5iPFTC.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
