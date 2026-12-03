import{r as p,R as t}from"./iframe-D86DSFa0.js";import{L as n}from"./LineChart-1so5hoUo.js";import{R as s}from"./zIndexSlice-Bi_5Q9V4.js";import{p as c}from"./Page-Cj8EiXz7.js";import{C as l}from"./CartesianGrid-BmqcB35W.js";import{X as d}from"./XAxis-9kwfybrU.js";import{Y as y}from"./YAxis-Ba73BEnW.js";import{L as u}from"./Legend-FfcBs6hR.js";import{L as h}from"./Line--dhfCJyy.js";import{T as g}from"./Tooltip-D-IDwz-B.js";import"./preload-helper-Dp1pzeXC.js";import"./RechartsWrapper-Cym01yBA.js";import"./resolveDefaultProps-CeazGsh6.js";import"./get-cmkoey9f.js";import"./axisSelectors-p2xcA1Ga.js";import"./redux-toolkit.esm-CSOC9e6R.js";import"./index-Cvkfmaj_.js";import"./index-DIWn_zOG.js";import"./polarAxisSelectors-B0TdnTKd.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DqXZpYe_.js";import"./index-BU_JA29Z.js";import"./index-8xcJURoH.js";import"./renderedTicksSlice-BMXnVD3x.js";import"./index-DygdOtDc.js";import"./fillDefinitions-Cv9mLmmd.js";import"./CartesianChart-BONtJ_9u.js";import"./chartDataContext-McfY2F44.js";import"./CategoricalChart-CdRw7ryJ.js";import"./CartesianAxis-DQFRjeme.js";import"./Layer-1kaqjogI.js";import"./Text--hbsldAf.js";import"./ZIndexLayer-uV1gIwWi.js";import"./Label-BSAxfA9Z.js";import"./types-Cvqn9sqO.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./Symbols-DhdlMx6q.js";import"./symbol-DdHtaZ-6.js";import"./path-BBMZd4YL.js";import"./getUniqPayload-D-PJHqYW.js";import"./uniqBy-iKdWClSP.js";import"./iteratee-DoeQcoGi.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-ae-ryD4B.js";import"./Curve-CWm0ti_N.js";import"./step-DveGloxS.js";import"./useZoomAwareAnimation-BJs0MSyl.js";import"./dataEntryStyles-5fsHpaam.js";import"./ActivePoints-JBp0raei.js";import"./Dot-CZLkqmxg.js";import"./activeStyles-DkktW1N4.js";import"./useAnimationId-D8bnUZjX.js";import"./ErrorBarContext-BhaxZaW1.js";import"./SetGraphicalItem-BV4-mU7R.js";import"./ActiveShapeUtils-CbGGPxJ2.js";import"./useEffectiveDataKey-B1NcpVMt.js";import"./Cross-DwA8Lo8v.js";import"./Rectangle-CTC8lpiw.js";import"./util-Dxo8gN5i.js";import"./Sector-CouNzWsH.js";const wt={component:n,docs:{autodocs:!1}},e={render:()=>{const[r,o]=p.useState("pv");return t.createElement(t.Fragment,null,t.createElement("button",{type:"button",onClick:()=>{o(r==="pv"?"uv":"pv")}},"Change Data Key"),t.createElement(s,{width:"100%",height:"100%"},t.createElement(n,{width:500,height:400,data:c},t.createElement(l,{strokeDasharray:"3 3"}),t.createElement(d,{dataKey:"name"}),t.createElement(y,null),t.createElement(u,null),t.createElement(h,{type:"monotone",dataKey:r,stroke:"#8884d8",activeDot:{r:8}}),t.createElement(g,null))))}},xt=["ToggleBetweenDataKeys"];var a,i,m;e.parameters={...e.parameters,docs:{...(a=e.parameters)==null?void 0:a.docs,source:{originalSource:`{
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
