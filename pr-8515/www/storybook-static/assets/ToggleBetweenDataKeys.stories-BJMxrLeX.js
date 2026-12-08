import{r as p,R as t}from"./iframe-BlHu0135.js";import{L as n}from"./LineChart-BBwu_gXQ.js";import{R as s}from"./zIndexSlice-Ba7c4Jns.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-CXNPXXK4.js";import{X as d}from"./XAxis-CtgRa_N1.js";import{Y as y}from"./YAxis-BIr4mGJg.js";import{L as u}from"./Legend-CDeXfn3c.js";import{L as h}from"./Line-CwEmGhsH.js";import{T as g}from"./Tooltip-BWlFUVtp.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-DGBuxDy9.js";import"./resolveDefaultProps-BcSnRbuN.js";import"./get-cmkoey9f.js";import"./axisSelectors-BiwRCxwi.js";import"./redux-toolkit.esm-Cd4WipSG.js";import"./index-B_EQXDUV.js";import"./index-D2_ZpcBo.js";import"./polarAxisSelectors-DLbI0tRJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-BwuF3ZRU.js";import"./index-xsBDTeCC.js";import"./index-CvqWRl12.js";import"./renderedTicksSlice-3HoBmwSM.js";import"./index-CpLZTgc0.js";import"./fillDefinitions-WuD73wxd.js";import"./CartesianChart-QrXcP8to.js";import"./chartDataContext-BYvMVvdd.js";import"./CategoricalChart-Cj92lbCL.js";import"./CartesianAxis-0lBN6yqE.js";import"./Layer-DWT2iXSu.js";import"./Text-Bn1JWf1L.js";import"./ZIndexLayer-BlmC74IV.js";import"./Label-CsKC_4BR.js";import"./types-CyQvDS7-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./Symbols-DO0q3A5g.js";import"./symbol-BqQaDb1S.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-Bq2Ki5WG.js";import"./uniqBy-DkaiuRKj.js";import"./iteratee-HWEoBxDo.js";import"./isArguments-C5dUpGuG.js";import"./getRadiusAndStrokeWidthFromDot-uJ0dg6xN.js";import"./Curve-DVvh-IP3.js";import"./step-Bqp0A582.js";import"./useZoomAwareAnimation-Bsw6Ylea.js";import"./useAnimationId-bf63GnmC.js";import"./dataEntryStyles-C6m59olP.js";import"./ActivePoints-ChaJYnJ0.js";import"./Dot-CmrpLDc5.js";import"./activeStyles-DItxUczd.js";import"./ErrorBarContext-C9vIjqS1.js";import"./SetGraphicalItem-BSa8lGUR.js";import"./ActiveShapeUtils-CuinnI7K.js";import"./useEffectiveDataKey-CKHowKCW.js";import"./Cross-LRhlaPrg.js";import"./Rectangle-HlTnOcnS.js";import"./util-Dxo8gN5i.js";import"./Sector-cSZY4uRF.js";const Lt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},wt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
