import{r as p,R as t}from"./iframe-CKMJOeJV.js";import{L as n}from"./LineChart-Dp5O6dbk.js";import{R as s}from"./zIndexSlice-BowowWZQ.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BxNwiexL.js";import{X as d}from"./XAxis-DNNvyAeu.js";import{Y as y}from"./YAxis-CRj7Y09B.js";import{L as u}from"./Legend-Bk7BNx6N.js";import{L as h}from"./Line-CdBtn52O.js";import{T as g}from"./Tooltip-DUdigXbo.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-S6QvhnWJ.js";import"./resolveDefaultProps-Cu5dNeQg.js";import"./get-cmkoey9f.js";import"./axisSelectors-DVcHIbCr.js";import"./redux-toolkit.esm-CRsnA5u2.js";import"./index-Ch2-qKbM.js";import"./index-CfHqqt8-.js";import"./polarAxisSelectors-Diz4bXtK.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-W9YKZG52.js";import"./index-4JoHcLgc.js";import"./index-QUMGj96c.js";import"./renderedTicksSlice-8gNpRCZx.js";import"./index-CQ4de5om.js";import"./fillDefinitions-tNIqIIiM.js";import"./CartesianChart-B8lz9SED.js";import"./chartDataContext-unc28mDj.js";import"./CategoricalChart-Dg2KcAPX.js";import"./CartesianAxis-BnyZat7z.js";import"./Layer-4zao4VCJ.js";import"./Text-DqFQfrj8.js";import"./ZIndexLayer-BM_MvMEU.js";import"./Label-CLCn3YXH.js";import"./types-Bv-2UJcW.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-CAIctr_a.js";import"./symbol-DQG3O3V0.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-0vb-igae.js";import"./uniqBy-B641URGq.js";import"./iteratee-qj1-l8Hb.js";import"./isArguments-C3EsF7Rg.js";import"./getRadiusAndStrokeWidthFromDot-BUrZdoYM.js";import"./Curve-Dy83wjen.js";import"./step-Bgp__kIG.js";import"./useZoomAwareAnimation-C4WgXsvk.js";import"./dataEntryStyles-MtPEmRD-.js";import"./ActivePoints-BV52Nj1f.js";import"./Dot-DRo6mmMO.js";import"./activeStyles-rRgCVYOI.js";import"./useAnimationId-DAgGIdW9.js";import"./ErrorBarContext-DHkYNe-U.js";import"./SetGraphicalItem-D6qtTAug.js";import"./ActiveShapeUtils-BbUn4DnO.js";import"./useEffectiveDataKey-Dsr2DoWu.js";import"./Cross-JhA9IBle.js";import"./Rectangle-DuzvtCCp.js";import"./util-Dxo8gN5i.js";import"./Sector-FTgsGYyD.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
