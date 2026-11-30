import{r as p,R as t}from"./iframe-DPZ7261C.js";import{L as n}from"./LineChart-DFHubZBK.js";import{R as s}from"./zIndexSlice-ClFFxSep.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-D10fGKrN.js";import{X as d}from"./XAxis-5hOOxY2A.js";import{Y as y}from"./YAxis-CKS82LtM.js";import{L as u}from"./Legend-P6-dduCl.js";import{L as h}from"./Line-CimQw_Oe.js";import{T as g}from"./Tooltip-Co7oQCvT.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-IMUyoUwK.js";import"./resolveDefaultProps-BOEiL9p7.js";import"./get-CjriyByo.js";import"./axisSelectors-BQFU3JT-.js";import"./redux-toolkit.esm--FsaCbQU.js";import"./index-CT0T4gGu.js";import"./index-BCqedBB7.js";import"./polarAxisSelectors-Cqh-s8Iu.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-WUUfLezB.js";import"./index-GE5QqDRN.js";import"./index-BisMcsd8.js";import"./renderedTicksSlice-D5JQ6VCZ.js";import"./index-CmBUTU9N.js";import"./fillDefinitions-Dd2L0aeX.js";import"./CartesianChart-Bi0rwh2F.js";import"./chartDataContext-DDwGmNwY.js";import"./CategoricalChart-B9BbZpj4.js";import"./CartesianAxis-r5rq4IJl.js";import"./Layer-CXWtDzVy.js";import"./Text-Btx8V-bM.js";import"./ZIndexLayer-zor8vGua.js";import"./Label-BatKWQrk.js";import"./types-D3v6C0vl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./Symbols-MDDijgHC.js";import"./symbol-D2mk9cTO.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-m4tQddR4.js";import"./uniqBy-CcTGGd3v.js";import"./iteratee-BVkydvKX.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-w9Tv3oRj.js";import"./Curve-B1-h177o.js";import"./step-jECMUAh0.js";import"./dataEntryStyles-Cgw3cHkN.js";import"./ActivePoints-COg1rymg.js";import"./Dot-DrclzESb.js";import"./activeStyles-Cn-22yhV.js";import"./useAnimationId-CQOQthIh.js";import"./ErrorBarContext-BtmpYc33.js";import"./SetGraphicalItem-DQWw8R5Y.js";import"./ActiveShapeUtils-BfwQrST3.js";import"./useEffectiveDataKey-BDd8J9w0.js";import"./Cross-BF_sQOME.js";import"./Rectangle-DEOOroUZ.js";import"./util-Dxo8gN5i.js";import"./Sector-B6rSQp6w.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
