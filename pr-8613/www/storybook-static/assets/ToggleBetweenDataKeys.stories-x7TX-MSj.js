import{r as p,R as t}from"./iframe-WHuGg4QS.js";import{L as m}from"./LineChart-CmZlz2MO.js";import{R as s}from"./zIndexSlice-D_tiV5-q.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-DtxO3GdD.js";import{X as d}from"./XAxis-BP9aWlR5.js";import{Y as y}from"./YAxis-5fPQZa04.js";import{L as u}from"./Legend-ZnUC2Wqg.js";import{L as h}from"./Line-CjmyGR72.js";import{T as g}from"./Tooltip-B4vb_tj1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-66mheBVT.js";import"./resolveDefaultProps-C_XtR5Fr.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DR0ruiCM.js";import"./redux-toolkit.esm-BlbjF4vA.js";import"./index-DIgoQJns.js";import"./index-C_-PsupT.js";import"./polarAxisSelectors-CsReARWv.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DchZkuYb.js";import"./index-tCeSwZ6b.js";import"./renderedTicksSlice-B3f4i-om.js";import"./index-Biqn7XbZ.js";import"./fillDefinitions-NNrE-bMk.js";import"./CartesianChart-DQ9Vbg-y.js";import"./chartDataContext-D9Re66ut.js";import"./CategoricalChart-C8vhlpJ5.js";import"./CartesianAxis-DSG24zdT.js";import"./tags-1ets24TJ.js";import"./Layer-wrJxqWuL.js";import"./Text-CSLmthBY.js";import"./ZIndexLayer-aR06lx_A.js";import"./Label-5zU7Azc_.js";import"./types-Dbzjnqxx.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-Cu2xwjUW.js";import"./symbol-B8H-kT6z.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-DkzDFgzh.js";import"./dataEntryStyles-Y8LDjCDH.js";import"./Curve-BXxi5ige.js";import"./step-C0eLNTWA.js";import"./useAnimationId-CLVDFogi.js";import"./ActivePoints-CpqEpX4d.js";import"./Dot-DASRVJFR.js";import"./activeStyles-Ch2bUICg.js";import"./ErrorBarContext-Ba8M9mAz.js";import"./SetGraphicalItem-FS42cE3p.js";import"./ActiveShapeUtils-DVaixMwW.js";import"./useEffectiveDataKey-JsGbYMSw.js";import"./Cross-C7qe1HP2.js";import"./Rectangle-CCk99vxU.js";import"./util-Dxo8gN5i.js";import"./Sector-n2ZjQHgP.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
