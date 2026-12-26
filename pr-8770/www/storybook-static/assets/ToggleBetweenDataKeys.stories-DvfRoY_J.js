import{r as p,R as t}from"./iframe-DlWB1v4k.js";import{L as m}from"./LineChart-CbWbh34Y.js";import{R as s}from"./zIndexSlice-BRW5onMq.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DsIUX5mB.js";import{X as d}from"./XAxis-DW-1l9SP.js";import{Y as y}from"./YAxis-CIhpyfjg.js";import{L as u}from"./Legend-D9TMhaHo.js";import{L as h}from"./Line-CKzxWq3Y.js";import{T as g}from"./Tooltip-CI9ul9jD.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-BcQ5RZhY.js";import"./resolveDefaultProps-DQqGtGbV.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BuGm_Gcs.js";import"./redux-toolkit.esm-C_mv3BIc.js";import"./index-BY59mnn_.js";import"./index-OojxuZAt.js";import"./polarAxisSelectors-Bdt5c_Fz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJ-bgUEk.js";import"./index-BeFf8sxG.js";import"./renderedTicksSlice-CAZggi0K.js";import"./index-BHienPro.js";import"./fillDefinitions-C9GNyTIe.js";import"./CartesianChart-Dw8ax5lo.js";import"./chartDataContext-DosgYC3P.js";import"./CategoricalChart-yQszKfhx.js";import"./CartesianAxis-CV8naIyJ.js";import"./tags-1ets24TJ.js";import"./Layer-Dpv8k6Uw.js";import"./Text-DStVJ364.js";import"./ZIndexLayer-BJwYy5bj.js";import"./Label-BEUUbKBP.js";import"./types-O4HgPabc.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-ChLBD17Z.js";import"./symbol-pmpC0Uy8.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CJ9tktdp.js";import"./step-BlyAd3VL.js";import"./useAnimationId-B9fIukM1.js";import"./dataEntryStyles-CFE5M_iT.js";import"./ActivePoints-D89up-O2.js";import"./Dot-B9nIFCv7.js";import"./activeStyles-CP861KzQ.js";import"./ErrorBarContext-COf0ZHLB.js";import"./SetGraphicalItem-BCBs6IJg.js";import"./useIsDotOffScreen-Ku8qrP_L.js";import"./ActiveShapeUtils-Bjr47VyY.js";import"./useEffectiveDataKey-BdOr0LIr.js";import"./Cross-FwV8weaz.js";import"./Rectangle-CnKAAl2g.js";import"./util-Dxo8gN5i.js";import"./Sector-B30btUxs.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
}`,...(n=(i=e.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};export{e as ToggleBetweenDataKeys,Lt as __namedExportsOrder,Et as default};
