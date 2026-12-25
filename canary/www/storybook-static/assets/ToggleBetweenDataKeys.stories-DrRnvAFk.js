import{r as p,R as t}from"./iframe-DNVIKvRV.js";import{L as m}from"./LineChart-CJnYKzka.js";import{R as s}from"./zIndexSlice-EGKKax6F.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CzbhuM4s.js";import{X as d}from"./XAxis-Bls4w4fQ.js";import{Y as y}from"./YAxis-D2_MfbSv.js";import{L as u}from"./Legend-OtfC7kkF.js";import{L as h}from"./Line-BQ4JnC4O.js";import{T as g}from"./Tooltip-D3q6qndP.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-CrOf8K3F.js";import"./resolveDefaultProps-CLKDVvrg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DY9OCNGL.js";import"./redux-toolkit.esm-Dbb46TLp.js";import"./index-BUiZeIds.js";import"./index-D1YPJHEp.js";import"./polarAxisSelectors-CJlVdb_3.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-COHWr3iQ.js";import"./index-DX4PbeDL.js";import"./renderedTicksSlice-DbVQCepV.js";import"./index-Cz5wHV_f.js";import"./fillDefinitions-DkIBoTBk.js";import"./CartesianChart-BFkG_t-n.js";import"./chartDataContext-Bebyjb2Y.js";import"./CategoricalChart-eTscwbQm.js";import"./CartesianAxis-DsAHcrfS.js";import"./tags-1ets24TJ.js";import"./Layer-R6JCKlsr.js";import"./Text-ImmwMpcx.js";import"./ZIndexLayer-Akpva6c8.js";import"./Label-Dd8TjELc.js";import"./types-BJ1EmATB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BOVOTdY_.js";import"./symbol-C8bgm2wu.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./once-Cymp7K-m.js";import"./Curve-CH8hJ7Xe.js";import"./step-CqJ3eBrJ.js";import"./useAnimationId-DXkSVqdj.js";import"./dataEntryStyles-C_mWPzfY.js";import"./ActivePoints-DS0uORpL.js";import"./Dot-CHEBHaqF.js";import"./activeStyles-BQO_M73m.js";import"./ErrorBarContext-Btt-N7DT.js";import"./SetGraphicalItem-CPcgKfVN.js";import"./useIsDotOffScreen-GydvIMPV.js";import"./ActiveShapeUtils-BNzq39we.js";import"./useEffectiveDataKey-CoFjAcli.js";import"./Cross-CvD2DpIm.js";import"./Rectangle-rXKUPuYE.js";import"./util-Dxo8gN5i.js";import"./Sector-Cn6rhVqP.js";const Et={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Lt=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
