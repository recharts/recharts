import{r as p,R as t}from"./iframe-B_nll4Oq.js";import{L as m}from"./LineChart-DsbbhRkY.js";import{R as s}from"./zIndexSlice-D8szlU2Q.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-B-bUthFt.js";import{X as d}from"./XAxis-BQs1kM8N.js";import{Y as y}from"./YAxis-6CRZKymF.js";import{L as u}from"./Legend-DP4vTskV.js";import{L as h}from"./Line-QRw0V7xY.js";import{T as g}from"./Tooltip-D8aCn-e0.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-GfX8J1HA.js";import"./resolveDefaultProps-Dj40K6lZ.js";import"./get-DkFe6FfX.js";import"./axisSelectors-BMr9kRGu.js";import"./redux-toolkit.esm-juQZlVn5.js";import"./index-DqYjmyuI.js";import"./index-C9Hlw0l2.js";import"./polarAxisSelectors-CdjT7y4u.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-DEmHmeIX.js";import"./index-DRsBtIKv.js";import"./renderedTicksSlice-Cbt5JpjU.js";import"./index-Cj262hKb.js";import"./fillDefinitions-CQ68mGvj.js";import"./CartesianChart-BOfU25Ri.js";import"./chartDataContext-I6j3dPxk.js";import"./CategoricalChart-3TV28ua7.js";import"./CartesianAxis-CTD1HNya.js";import"./tags-1ets24TJ.js";import"./Layer-D8ksJXKW.js";import"./Text-Dq7UNNQE.js";import"./ZIndexLayer-B5MDS8QK.js";import"./Label-Dq1ARsxx.js";import"./types-CYRkbHnY.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-D4eA6DeH.js";import"./symbol-X4yqBvyP.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./useIsDotOffScreen-BXk49ZRB.js";import"./dataEntryStyles-QQJKEWRD.js";import"./Curve-Dw3-yyaB.js";import"./step-CzOuqI6B.js";import"./useAnimationId-C3bOMqlO.js";import"./ActivePoints-BBl-20_x.js";import"./Dot-D_1YJqZz.js";import"./activeStyles-CwTEgsdT.js";import"./ErrorBarContext-wwbCVxLW.js";import"./SetGraphicalItem-C8H8PW8R.js";import"./ActiveShapeUtils-QlhTl40R.js";import"./useEffectiveDataKey-DOR49qlY.js";import"./Cross-9Uk0zA0N.js";import"./Rectangle-WCc0WWWJ.js";import"./util-Dxo8gN5i.js";import"./Sector-EFq89GnN.js";const Ct={component:m,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(m,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},Et=["ToggleBetweenDataKeys"];var a,i,n;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
