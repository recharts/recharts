import{r as p,R as t}from"./iframe-N76OpCzS.js";import{L as m}from"./LineChart-WB76vHC-.js";import{R as s}from"./zIndexSlice-Tqcj6VRM.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-tjebG1dW.js";import{X as d}from"./XAxis-DmNcZQsd.js";import{Y as y}from"./YAxis-DZGYEbw4.js";import{L as u}from"./Legend-GcKDsC3K.js";import{L as h}from"./Line-D3keXoCA.js";import{T as g}from"./Tooltip-DAUJ4k7S.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Bd3Bt8nR.js";import"./resolveDefaultProps-D-TV38mx.js";import"./get-DkFe6FfX.js";import"./axisSelectors-uVG132wl.js";import"./redux-toolkit.esm-S2mOCsif.js";import"./index-BpnJinDB.js";import"./index-DHqb46_r.js";import"./polarAxisSelectors-DqVKchIX.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-T0f1NrTp.js";import"./index-DClHje7h.js";import"./renderedTicksSlice-WQMkNgRN.js";import"./index-BlnsenxF.js";import"./fillDefinitions-y1gn1Kyh.js";import"./CartesianChart-Na3e3JoN.js";import"./chartDataContext-CJM_YnMl.js";import"./CategoricalChart-B4QjSdfZ.js";import"./CartesianAxis-m8-K0A5k.js";import"./tags-1ets24TJ.js";import"./Layer-C0LhKnCT.js";import"./Text-CPcRzTh3.js";import"./ZIndexLayer-DM2-OSYd.js";import"./Label-BF1dmjYX.js";import"./types-CHt__MfM.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BRRaucCm.js";import"./symbol-D04VEcPT.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-CYONnoex.js";import"./dataEntryStyles-BPsjQE1P.js";import"./Curve-DPaUUi-P.js";import"./step-X-4YaLi9.js";import"./useAnimationId-BtZurouq.js";import"./ActivePoints-XKuPSdUP.js";import"./Dot-Hxt6Qm55.js";import"./activeStyles-BMQChZ5z.js";import"./ErrorBarContext-CQC7Mf1R.js";import"./SetGraphicalItem-DGR-V1_x.js";import"./ActiveShapeUtils-Bu-pQQ1o.js";import"./useEffectiveDataKey-DJQ0lHWg.js";import"./Cross-Bn06htte.js";import"./Rectangle-CyeBEWWq.js";import"./util-Dxo8gN5i.js";import"./Sector-ZEOL32Xb.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
