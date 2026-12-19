import{r as p,R as t}from"./iframe-Dny54qar.js";import{L as m}from"./LineChart-CspH5ZWL.js";import{R as s}from"./zIndexSlice-CKwOp7a8.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B5p7r82h.js";import{X as d}from"./XAxis-otBuYWEA.js";import{Y as y}from"./YAxis-DBbnAFfr.js";import{L as u}from"./Legend-C5-Yg7lG.js";import{L as h}from"./Line-BtZhpGTp.js";import{T as g}from"./Tooltip-1qwfg0Uj.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-C8nIHdEM.js";import"./resolveDefaultProps-CBIwPB2i.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BEjWoCu7.js";import"./redux-toolkit.esm-DYYITQ74.js";import"./index-CQeBt0Qp.js";import"./index-BeudN6lf.js";import"./polarAxisSelectors-CZgRit3B.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BAI5l1bp.js";import"./index-m4-HPrGi.js";import"./renderedTicksSlice-4TccMNMi.js";import"./index-B_FhtDwT.js";import"./fillDefinitions-DHVBlL3e.js";import"./CartesianChart-ByHwD3Yy.js";import"./chartDataContext-BKiowa_y.js";import"./CategoricalChart-DPejQ982.js";import"./CartesianAxis-DdLfRC_i.js";import"./tags-1ets24TJ.js";import"./Layer-D1PxC9tQ.js";import"./Text-C-prtLPF.js";import"./ZIndexLayer-DIj6FLvO.js";import"./Label-BT3IJ1HC.js";import"./types-DdLpoW3_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BZBXkgce.js";import"./symbol-Bec7sHhx.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-D4diwwJi.js";import"./dataEntryStyles-CuqdZv5D.js";import"./Curve-C1viyaRE.js";import"./step-D8z678gm.js";import"./useAnimationId-Dl_ucOQh.js";import"./ActivePoints-Cbsfe29X.js";import"./Dot-BGVuJxer.js";import"./activeStyles-A5B8H3Fj.js";import"./ErrorBarContext-Dgb4jvTl.js";import"./SetGraphicalItem-Dm5ey-2x.js";import"./ActiveShapeUtils-1ceXnKHR.js";import"./useEffectiveDataKey-B9ThkuSK.js";import"./Cross-igIN9rUT.js";import"./Rectangle-DwW3bVEa.js";import"./util-Dxo8gN5i.js";import"./Sector-CWcZQOrK.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Et as __namedExportsOrder,Ct as default};
