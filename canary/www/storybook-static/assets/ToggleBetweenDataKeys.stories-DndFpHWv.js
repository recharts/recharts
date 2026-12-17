import{r as p,R as t}from"./iframe-CRI-s_VR.js";import{L as m}from"./LineChart-BC2-7gvK.js";import{R as s}from"./zIndexSlice-CJzYzqLB.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D6xDHzMJ.js";import{X as d}from"./XAxis-svif7B8f.js";import{Y as y}from"./YAxis-C0Z6Lieq.js";import{L as u}from"./Legend-BvgGq6W2.js";import{L as h}from"./Line-B5-Fu_Ut.js";import{T as g}from"./Tooltip-BCObJbF1.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DY5dWwM1.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./axisSelectors-B6M5cAZT.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./CartesianAxis-DigC5tO3.js";import"./tags-1ets24TJ.js";import"./Layer-CMrZgKdn.js";import"./Text-DjEFEp56.js";import"./ZIndexLayer-DRo4lx2e.js";import"./Label-t7W1aGp0.js";import"./types-Dvxlu7HY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./getRadiusAndStrokeWidthFromDot-CJmldMJY.js";import"./Curve-ClZaq8Q9.js";import"./step-B9HuswIc.js";import"./useAnimationId-uy-uN1ve.js";import"./dataEntryStyles-CgoTqq9P.js";import"./ActivePoints-Dc6IoQd3.js";import"./Dot-DloWDNj6.js";import"./activeStyles-SpEaJlaZ.js";import"./ErrorBarContext-P0OD53YC.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./useEffectiveDataKey-Bjhswz_p.js";import"./Cross-_R1rEwfv.js";import"./Rectangle-Cdxpiyn3.js";import"./util-Dxo8gN5i.js";import"./Sector-Bfpbfjpi.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
