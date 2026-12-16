import{r as p,R as t}from"./iframe-Dh31czs8.js";import{L as m}from"./LineChart-BiSMXaY8.js";import{R as s}from"./zIndexSlice-Cncxirpu.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-C8arCZR1.js";import{X as d}from"./XAxis-Bu-qcOnH.js";import{Y as y}from"./YAxis-EmLBgojS.js";import{L as u}from"./Legend-Bx5q9u-J.js";import{L as h}from"./Line-CZBysvlP.js";import{T as g}from"./Tooltip-DgC_t3Ul.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-B7jW5hXy.js";import"./resolveDefaultProps-DabeLJm-.js";import"./get-DkFe6FfX.js";import"./axisSelectors-KGL8TKmb.js";import"./redux-toolkit.esm-BB3xRarx.js";import"./index-CplniUvY.js";import"./index-DzbU_CvF.js";import"./polarAxisSelectors-CN0275ul.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BIPD9fTz.js";import"./index-ChT2v5CH.js";import"./renderedTicksSlice-BNvHqc5t.js";import"./index-BbI1azRp.js";import"./fillDefinitions-DHsapmJA.js";import"./CartesianChart-C-0VPOer.js";import"./chartDataContext-Cn0eG48r.js";import"./CategoricalChart-DxrIpqTy.js";import"./CartesianAxis-CKf4bBIo.js";import"./tags-1ets24TJ.js";import"./Layer-ufzuMGC1.js";import"./Text-B7lon_CR.js";import"./ZIndexLayer-D7FFSK8c.js";import"./Label-BxCevU4H.js";import"./types-CKkI1pIs.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CS4MaQsC.js";import"./symbol-5d2e4tlr.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-Bf_pkTpz.js";import"./Curve-bJ1Cb21y.js";import"./step-Dief_dok.js";import"./useAnimationId-D5jRYJXP.js";import"./dataEntryStyles-B0FAQ_6T.js";import"./ActivePoints-1zYPoINY.js";import"./Dot-NvPG_dBh.js";import"./activeStyles-CNrFOlax.js";import"./ErrorBarContext-3VJB-m44.js";import"./SetGraphicalItem-CEqfDZOn.js";import"./ActiveShapeUtils-CEM184kn.js";import"./useEffectiveDataKey-Djl12xpd.js";import"./Cross-DWxvNSEz.js";import"./Rectangle-DKXox-q1.js";import"./util-Dxo8gN5i.js";import"./Sector-PNYo9Frk.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
