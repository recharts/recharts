import{r as p,R as t}from"./iframe-auXR4YzP.js";import{L as n}from"./LineChart-B73W07a1.js";import{R as s}from"./zIndexSlice-CHAetBia.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-ByOSuMqD.js";import{X as d}from"./XAxis-C0HqGmYN.js";import{Y as y}from"./YAxis-2ZRuqLrn.js";import{L as u}from"./Legend-BtFjTq2B.js";import{L as h}from"./Line-tGD0g3DE.js";import{T as g}from"./Tooltip-V1-jmz4u.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-D39kkzLW.js";import"./resolveDefaultProps-6COrQjaM.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CcYUX65p.js";import"./redux-toolkit.esm-v3gkT-v4.js";import"./index-VPSClfb1.js";import"./index-CFmQqpNa.js";import"./viewport-M-h5nENo.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-W6F4OKnk.js";import"./index-CeEPVDC9.js";import"./renderedTicksSlice-BmRLP5w0.js";import"./index-CK0Ht6o1.js";import"./fillDefinitions-DAMZGpSb.js";import"./CartesianChart-CdF_ywGg.js";import"./chartDataContext-DylaOL_l.js";import"./CategoricalChart-C2-e91Ap.js";import"./getTicks-92KtG4Hg.js";import"./Text-D8RkAfdg.js";import"./ZIndexLayer-OUQx5bkT.js";import"./CartesianAxis-CWwETadd.js";import"./tags-1ets24TJ.js";import"./Layer-D7bWOPhD.js";import"./Label-NAkkogpG.js";import"./types-QICOF_m5.js";import"./zoomAnimationRegistry-I5vOce1y.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BHgDqPeY.js";import"./symbol-Cm3VUJbW.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-D4mRL6zg.js";import"./step-BQWbkbYf.js";import"./useAnimationId-BNGtkx4Y.js";import"./dataEntryStyles-qHQFC4qn.js";import"./ActivePoints-L9CL9P41.js";import"./Dot-DKScA_NM.js";import"./activeStyles-DXHG9YjK.js";import"./ErrorBarContext-DRl_SsMP.js";import"./SetGraphicalItem-DTBpBcEU.js";import"./useIsDotOffScreen-Bw_9X6N7.js";import"./ActiveShapeUtils-ZRfVLTjB.js";import"./useEffectiveDataKey-BRLSm5u_.js";import"./Cross-VcmGoMQ1.js";import"./Rectangle-D19od265.js";import"./util-Dxo8gN5i.js";import"./Sector-B4GJUl8g.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
