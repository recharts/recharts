import{r as p,R as t}from"./iframe-CtKDf9gk.js";import{L as n}from"./LineChart-vLQ3P7yn.js";import{R as s}from"./zIndexSlice-Dc910ahe.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-XnrRweAD.js";import{X as d}from"./XAxis-DGBgS73Z.js";import{Y as y}from"./YAxis-w4bVpzG-.js";import{L as u}from"./Legend-Cr7qKDSP.js";import{L as h}from"./Line-CRCIOZ9c.js";import{T as g}from"./Tooltip-BTehqFpL.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DHFI_VpD.js";import"./resolveDefaultProps-Bxi_Erl9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-r6whePwW.js";import"./redux-toolkit.esm-BwCOsLkU.js";import"./index-C1QX9NCG.js";import"./index-Cw_nk4pS.js";import"./polarAxisSelectors-DtdUqSXJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Dg-WEc2u.js";import"./index-DvAZ-0xk.js";import"./renderedTicksSlice-AUUKkw4k.js";import"./index-CPlbUzZW.js";import"./fillDefinitions-XtS08d0f.js";import"./CartesianChart-B-rI_RQh.js";import"./chartDataContext-BlWMGBQe.js";import"./CategoricalChart-Br1XjfS4.js";import"./CartesianAxis-Csgn11wr.js";import"./tags-1ets24TJ.js";import"./Layer-CC40YXS2.js";import"./Text-CmZn3p4y.js";import"./ZIndexLayer-DeL8uJDd.js";import"./Label-DNlEYC3d.js";import"./types-BOFysFyM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CydEQ2wF.js";import"./symbol-exh0EjHV.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-_h9D1-JW.js";import"./step-BVOZg_97.js";import"./zoomAnimationRegistry-B2Zc8Co8.js";import"./useAnimationId-aUZ3vA87.js";import"./dataEntryStyles-COd-jwJM.js";import"./ActivePoints-BBbgFMMY.js";import"./Dot-DUvk4AsF.js";import"./activeStyles-p66YbNbd.js";import"./ErrorBarContext-533rci1Z.js";import"./SetGraphicalItem-fwPUAd15.js";import"./useIsDotOffScreen-V6mJKqRq.js";import"./ActiveShapeUtils-CsLqfc8w.js";import"./useEffectiveDataKey-Crdl2isZ.js";import"./Cross-ue1Gxnag.js";import"./Rectangle-B7rRdfup.js";import"./util-Dxo8gN5i.js";import"./Sector-BYdMuUH1.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
