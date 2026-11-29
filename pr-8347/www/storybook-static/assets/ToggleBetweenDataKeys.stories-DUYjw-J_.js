import{r as p,R as t}from"./iframe-CekOcZP8.js";import{L as n}from"./LineChart-LZ8P5F3L.js";import{R as s}from"./zIndexSlice-D9D_2f1H.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D3wWnsjQ.js";import{X as d}from"./XAxis-C5CS1NuP.js";import{Y as y}from"./YAxis-BxAyR-QU.js";import{L as u}from"./Legend-WSptOPC_.js";import{L as h}from"./Line-eiI3qi71.js";import{T as g}from"./Tooltip-CeWWqb-g.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CYo7cc0c.js";import"./resolveDefaultProps-BWrW-IRs.js";import"./get-CjriyByo.js";import"./axisSelectors-Dpes7NFA.js";import"./redux-toolkit.esm-DAzy1m0j.js";import"./index-BnJu_FZR.js";import"./index-DRL4FF5f.js";import"./polarAxisSelectors-CsWqGWux.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-N350MAYW.js";import"./index-C_J9lpAY.js";import"./index-DFBTtEvb.js";import"./renderedTicksSlice-CQQ6Sl1d.js";import"./index-BZ524oJn.js";import"./fillDefinitions-BCoQODNk.js";import"./CartesianChart-DC_hr9Ab.js";import"./chartDataContext--dr-CedO.js";import"./CategoricalChart-CdtHMHjF.js";import"./CartesianAxis-CFMn2lZW.js";import"./Layer-PDtSLnFK.js";import"./Text-BOHXrhQr.js";import"./ZIndexLayer-CgM6rRUd.js";import"./Label-BmTAxpyZ.js";import"./types-X6qrT8wD.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-CZKmLKBW.js";import"./symbol-Hd65rckC.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-lzeI0ngW.js";import"./uniqBy-WHSN9AFR.js";import"./iteratee-s_O913z_.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-COGSt_lK.js";import"./Curve-fVB44drC.js";import"./step-CBsbh9FK.js";import"./dataEntryStyles-DqW4y9oC.js";import"./ActivePoints-DE_TnaIL.js";import"./Dot-CQPzaVIj.js";import"./activeStyles-ByLiOl-h.js";import"./useAnimationId-D18zbABa.js";import"./ErrorBarContext-F4EKKA2E.js";import"./SetGraphicalItem-BYVfRKVy.js";import"./ActiveShapeUtils-DWo3C2PV.js";import"./useEffectiveDataKey-8c3N2H-e.js";import"./Cross-DIJEhyRQ.js";import"./Rectangle-B_WG0n20.js";import"./util-Dxo8gN5i.js";import"./Sector-BTKP3vtq.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
