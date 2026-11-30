import{r as p,R as t}from"./iframe-CoitemY9.js";import{L as n}from"./LineChart-BUR-BK6I.js";import{R as s}from"./zIndexSlice-tSDLafkP.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B4aVulb-.js";import{X as d}from"./XAxis-C9zQaaGH.js";import{Y as y}from"./YAxis-s-mqlIr3.js";import{L as u}from"./Legend-DrGCwxkg.js";import{L as h}from"./Line-bHaBqcgr.js";import{T as g}from"./Tooltip-COdcKRB8.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CUMuZT67.js";import"./resolveDefaultProps-DIfTy_0H.js";import"./get-CjriyByo.js";import"./axisSelectors-DvGeTgsS.js";import"./redux-toolkit.esm-DZjEBF5g.js";import"./index-D9vgxtqy.js";import"./index-BoizFSs8.js";import"./polarAxisSelectors-DgTVb8H8.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DY8MEJ3W.js";import"./index-Cch4gJP6.js";import"./index-BW-0-kFC.js";import"./renderedTicksSlice-oXncjmTa.js";import"./index-CGidpMI0.js";import"./fillDefinitions-BAxmERRy.js";import"./CartesianChart-BAYM4uAm.js";import"./chartDataContext-B1wB3rCZ.js";import"./CategoricalChart-CKmtT13F.js";import"./CartesianAxis-BjDoh6Nd.js";import"./Layer-C7w6qAUm.js";import"./Text-gTFPdgLI.js";import"./ZIndexLayer-CpQbGgp4.js";import"./Label-CJbnRIeC.js";import"./types-DtNF1SDq.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CS5ddPem.js";import"./symbol-BF1UWUpm.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-5zI6vlfc.js";import"./uniqBy-B34E6Zfq.js";import"./iteratee-BV9XKhEl.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-CbB1sU8t.js";import"./Curve-Dq1Zs_0U.js";import"./step-CckGKeb7.js";import"./dataEntryStyles-Dl6sLzUC.js";import"./ActivePoints-Dh_OTYdF.js";import"./Dot-B98tfRt3.js";import"./activeStyles-Bw-q77XM.js";import"./useAnimationId-Dv-mOEbt.js";import"./ErrorBarContext-BdqcvXes.js";import"./SetGraphicalItem-B3EieuKO.js";import"./ActiveShapeUtils-Da7ss05M.js";import"./useEffectiveDataKey-Cz7i30oV.js";import"./Cross-C8_uhgu9.js";import"./Rectangle-CTzMalmu.js";import"./util-Dxo8gN5i.js";import"./Sector-CUGVnv6o.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as ToggleBetweenDataKeys,wt as __namedExportsOrder,Lt as default};
